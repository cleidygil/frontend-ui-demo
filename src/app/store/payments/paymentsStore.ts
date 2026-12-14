import { create } from 'zustand';
import apiClient from '@/app/service/client';
import { SNPPayment, SNPPaymentResponse } from '@/app/transactions/interface/payments';

const getErrorStatus = (error: unknown): number | undefined => {
  if (typeof error !== 'object' || error === null) return undefined;
  if ('status' in error && typeof error.status === 'number') return error.status;
  if ('response' in error && typeof error.response === 'object' && error.response !== null) {
    const response = error.response;
    if ('status' in response && typeof response.status === 'number') return response.status;
  }
  return undefined;
};

const getErrorMessage = (error: unknown, fallback: string): string =>
  error instanceof Error ? error.message : fallback;

interface PaymentsState {
  payments: SNPPayment[];
  isLoading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  total: number;
  perPage: number;
  selectedCompanyRif: string | null;
  filters: {
    reference: string | null;
    dni: string | null;
    start_date: string | null;
    end_date: string | null;
    payment_method: string | null;
    status: number | null;
  };
}

const initialState: PaymentsState = {
  payments: [],
  isLoading: false,
  error: null,
  currentPage: 1,
  totalPages: 10,
  total: 0,
  perPage: 10,
  selectedCompanyRif: null,
  filters: {
    dni: null,
    start_date: null,
    end_date: null,
    payment_method: null,
    status: null,
    reference: null,
  },
};

interface PaymentFilters {
  dni?: string;
  start_date?: string;
  end_date?: string;
  payment_method?: string;
  status?: number;
  reference?: string;
}

interface PaginationParams {
  page?: number;
  per_page?: number;
}

interface PaymentsActions {
  fetchPayments: (params?: PaymentFilters & PaginationParams) => Promise<void>;
  fetchPaymentsByCompanyRif: (dni: string, params?: PaymentFilters & PaginationParams) => Promise<void>;
  fetchAllPaymentsForExport: (params?: PaymentFilters, onProgress?: (current: number, total: number) => void) => Promise<SNPPayment[]>;
  setSelectedCompanyRif: (rif: string | null) => void;
  setPage: (page: number) => void;
  setFilter: (filterName: string, value: string | number | null) => void;
  clearFilters: () => void;
  reset: () => void;
  logoutReset: () => void;
}

export const usePaymentsStore = create<PaymentsState & PaymentsActions>((set, get) => ({
  ...initialState,

  fetchPayments: async (params?: PaymentFilters & PaginationParams) => {
    set({ isLoading: true, error: null });
    
    try {
      const requestedPage = params?.page ?? get().currentPage;
      const requestedPerPage = params?.per_page ?? get().perPage;
      const queryParams = new URLSearchParams();
      
      if (params?.dni) queryParams.append('dni', params.dni);
      
      // Validar y formatear fechas - el backend requiere ambas fechas
      const startDateValue = params?.start_date;
      const endDateValue = params?.end_date;
      if (startDateValue || endDateValue) {
        
        // Si solo se proporciona start_date, usar la fecha actual como end_date
        if (startDateValue && !endDateValue) {
          const today = new Date();
          const todayStr = today.toISOString().split('T')[0];
          queryParams.append('start_date', startDateValue);
          queryParams.append('end_date', todayStr);
          console.log(`Auto-agregando end_date: ${todayStr} porque solo se proporcionó start_date`);
        }
        // Si solo se proporciona end_date, usar la misma fecha como start_date
        else if (endDateValue && !startDateValue) {
          queryParams.append('start_date', endDateValue);
          queryParams.append('end_date', endDateValue);
          console.log(`Auto-agregando start_date: ${endDateValue} porque solo se proporcionó end_date`);
        }
        // Si se proporcionan ambas fechas, validar que sean válidas
        else if (startDateValue && endDateValue) {
          const startDate = new Date(startDateValue);
          const endDate = new Date(endDateValue);
          if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
            queryParams.append('start_date', startDateValue);
            queryParams.append('end_date', endDateValue);
          } else {
            console.warn('Fechas inválidas proporcionadas, omitiendo filtros de fecha');
          }
        }
      }
      
      if (params?.payment_method) queryParams.append('payment_method', params.payment_method);
      if (params?.status !== undefined) queryParams.append('status', params.status.toString());
      if (params?.reference) queryParams.append('reference', params.reference);
      queryParams.set('page', requestedPage.toString());
      queryParams.set('per_page', requestedPerPage.toString());
      
      const url = `/api/orchestrator/snp/payments${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      
      const response: SNPPaymentResponse = await apiClient(url, { method: 'GET' });
      
      set({ 
        payments: response.data || [],
        currentPage: response.current_page || requestedPage,
        totalPages: response.last_page || 1,
        total: response.total || 0,
        perPage: response.per_page || requestedPerPage,
        isLoading: false,
        selectedCompanyRif: params?.dni || get().selectedCompanyRif,
        filters: {
          ...get().filters,
          dni: params?.dni || get().filters.dni,
          start_date: params?.start_date || get().filters.start_date,
          end_date: params?.end_date || get().filters.end_date,
          payment_method: params?.payment_method || get().filters.payment_method,
          status: params?.status ?? get().filters.status,
          reference: params?.reference || get().filters.reference,
        }
      });
      
    } catch (error: unknown) {
      console.error('Error fetching payments:', error);
      const status = getErrorStatus(error);
      
      // Manejo específico para errores del servidor
      let errorMessage = 'Error al cargar pagos';
      
      if (status === 500) {
        errorMessage = 'Error interno del servidor. Los filtros de fecha pueden no estar disponibles temporalmente.';
        console.warn('Server error 500 - continuing without showing error to user');
        
        // No mostrar error al usuario para errores 500, solo log
        set({ 
          isLoading: false,
          error: null // No mostrar error al usuario
        });
        return;
      } else if (status === 400) {
        errorMessage = 'Parámetros de búsqueda inválidos. Verifique las fechas seleccionadas.';
      } else if (status === 404) {
        errorMessage = 'No se encontraron datos para los filtros seleccionados.';
      }
      
      set({ 
        error: errorMessage,
        isLoading: false 
      });
    }
  },

  fetchPaymentsByCompanyRif: async (dni: string, params?: PaymentFilters & PaginationParams) => {
    const fullParams = {
      ...params,
      dni: dni
    };
    
    await get().fetchPayments(fullParams);
  },

  fetchAllPaymentsForExport: async (params?: PaymentFilters, onProgress?: (current: number, total: number) => void) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Aplicar filtros actuales si no se proporcionan parámetros
      const currentFilters = get().filters;
      const exportFilters = params || currentFilters;
      
      if (exportFilters.dni) queryParams.append('dni', exportFilters.dni);
      if (exportFilters.start_date) queryParams.append('start_date', exportFilters.start_date);
      if (exportFilters.end_date) queryParams.append('end_date', exportFilters.end_date);
      if (exportFilters.payment_method) queryParams.append('payment_method', exportFilters.payment_method);
      if (exportFilters.status !== undefined && exportFilters.status !== null) {
        queryParams.append('status', exportFilters.status.toString());
      }
      
      // Estrategia: obtener todos los registros por lotes
      const allPayments: SNPPayment[] = [];
      let currentPage = 1;
      const perPage = 100; // Usar límite seguro que el backend acepta
      let hasMoreData = true;
      let totalPages = 1;
      
      while (hasMoreData) {
        const batchParams = new URLSearchParams(queryParams);
        batchParams.append('per_page', perPage.toString());
        batchParams.append('page', currentPage.toString());
        
        const url = `/api/orchestrator/snp/payments?${batchParams.toString()}`;
        
        const response: SNPPaymentResponse = await apiClient(url, { method: 'GET' });
        
        // Actualizar total de páginas en la primera petición
        if (currentPage === 1) {
          totalPages = response.last_page || 1;
        }
        
        // Verificar si hay datos en esta página
        if (response.data && response.data.length > 0) {
          allPayments.push(...response.data);
          
          // Reportar progreso si se proporciona callback
          if (onProgress) {
            onProgress(currentPage, totalPages);
          }
        } else {
          hasMoreData = false;
          break;
        }
        
        // Verificar si hay más páginas basado en la respuesta del backend
        hasMoreData = currentPage < totalPages && response.data && response.data.length === perPage;
        currentPage++;
        
        // Pequeña pausa para no saturar el servidor
        if (hasMoreData) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }
      
      return allPayments;
      
    } catch (error: unknown) {
      console.error('Error fetching all payments for export:', error);
      throw new Error(getErrorMessage(error, 'Error al obtener pagos para exportación'));
    }
  },

  setSelectedCompanyRif: (dni) => {
    set({ selectedCompanyRif: dni });
    
    const { filters } = get();
    const params = { 
      page: 1,
      start_date: filters.start_date || undefined,
      end_date: filters.end_date || undefined,
      payment_method: filters.payment_method || undefined,
      status: filters.status !== null ? filters.status : undefined,
      reference: filters.reference || undefined
    };
    
    if (dni) {
      get().fetchPaymentsByCompanyRif(dni, params);
    } else {
      get().fetchPayments(params);
    }
  },

  setPage: (page) => {
    set({ currentPage: page });
    
    const { selectedCompanyRif, filters } = get();
    const params = { 
      page,
      start_date: filters.start_date || undefined,
      end_date: filters.end_date || undefined,
      payment_method: filters.payment_method || undefined,
      status: filters.status !== null ? filters.status : undefined,
      reference: filters.reference || undefined
    };
    
    if (selectedCompanyRif) {
      get().fetchPaymentsByCompanyRif(selectedCompanyRif, params);
    } else {
      get().fetchPayments(params);
    }
  },
  
  setFilter: (filterName, value) => {
    set(state => ({
      filters: {
        ...state.filters,
        [filterName]: value
      }
    }));
    
    const { selectedCompanyRif, filters } = get();
    const updatedFilters = {
      ...filters,
      [filterName]: value
    };
    
    const params = {
      page: 1,
      dni: selectedCompanyRif || updatedFilters.dni || undefined,
      start_date: updatedFilters.start_date || undefined,
      end_date: updatedFilters.end_date || undefined,
      payment_method: updatedFilters.payment_method || undefined,
      status: updatedFilters.status !== null ? updatedFilters.status : undefined,
      reference: updatedFilters.reference || undefined
    };
    
    get().fetchPayments(params);
  },
  
  clearFilters: () => {
    const currentState = get();
    const { selectedCompanyRif } = currentState;
    
    set({
      filters: {
        dni: null,
        start_date: null,
        end_date: null,
        payment_method: null,
        status: null,
        reference: null
      }
    });
    
    // Recargar pagos manteniendo el filtro de compañía si existe
    const params: PaymentFilters & PaginationParams = {
      page: 1,
      ...(selectedCompanyRif ? { dni: selectedCompanyRif } : {}),
    };
    
    get().fetchPayments(params);
  },

  reset: () => set({ ...initialState }),
  logoutReset: () => set({ ...initialState }),
}));
