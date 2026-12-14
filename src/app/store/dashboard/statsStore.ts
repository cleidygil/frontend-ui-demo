import { create } from 'zustand';
import apiClient from '@/app/service/client';

export interface CompanyStats {
  service_name?: string;
  dates: {
    amount: number; date: string; quantity: number; total: number; 
}[];
  company_id: string;
  company_name: string;
  quantity: number;
  total: number;
  data: {
    amount: number;
    date: string;
    quantity: number;
    total: number;
  }[];
}
export interface SnpStats {
  company_id: string;
  company_name: string;
  total_quantity: number;
  total_amount: number;
  quantity?: number;
  data?: {
    amount: number;
    date: string;
    quantity: number;
    total: number;
  }[];
  dates: {
    amount: number;
    date: string; 
    quantity: number; 
    total: number; 
  }[];
}

interface StatsState {
  stats: CompanyStats[];
  snpStats: SnpStats[];
  isLoading: boolean;
  isLoadingSnp: boolean;
  error: string | null;
  snpError: string | null;
  selectedCompanyId: string | null;
  startDate: string | null;
  endDate: string | null;
}

const initialState: StatsState = {
  stats: [],
  snpStats: [],
  isLoading: false,
  isLoadingSnp: false,
  error: null,
  snpError: null,
  selectedCompanyId: null,
  startDate: null,
  endDate: null,
};

interface StatsActions {
  fetchStats: (companyIds?: string[], startDate?: string, endDate?: string) => Promise<void>;
  fetchStatsByCompany: (companyId: string, startDate?: string, endDate?: string) => Promise<void>;
  fetchSnpStats: (dni?: string, startDate?: string, endDate?: string) => Promise<void>;
  fetchCombinedStats: (companyId?: string, dni?: string, startDate?: string, endDate?: string) => Promise<void>;
  setSelectedCompany: (companyId: string | null) => void;
  setDateRange: (startDate: string | null, endDate: string | null) => void;
  reset: () => void;
}

export const useStatsStore = create<StatsState & StatsActions>((set, get) => ({
  ...initialState,

  fetchStats: async (companyIds?: string[], startDate?: string, endDate?: string) => {
    set({ isLoading: true, error: null });
    
    try {
      const queryParams = new URLSearchParams();
      
      // Agregar company_ids si se proporcionan
      if (companyIds && companyIds.length > 0) {
        companyIds.forEach(id => {
          queryParams.append('company_ids[]', id);
        });
      }
      
      // Agregar fechas si se proporcionan
      if (startDate) queryParams.append('start_date', startDate);
      if (endDate) queryParams.append('end_date', endDate);
      
      const url = `/api/orchestrator/transactions/stats/by-company${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      
      const response = await apiClient(url, { method: 'GET' });
      const stats = response?.data || response || [];
      
      set({ 
        stats,
        isLoading: false,
        startDate,
        endDate
      });
      
    } catch (error: unknown) {
      console.error('Error fetching stats:', error);
      set({ 
        error: error instanceof Error ? error.message : 'Error al cargar estadísticas',
        isLoading: false 
      });
    }
  },

  fetchStatsByCompany: async (companyId: string, startDate?: string, endDate?: string) => {
    set({ isLoading: true, error: null });
    
    try {
      const queryParams = new URLSearchParams();
      
      // Agregar fechas si se proporcionan como query params
      if (startDate) queryParams.append('start_date', startDate);
      if (endDate) queryParams.append('end_date', endDate);
      
      const url = `/api/orchestrator/transactions/stats/by-company/${companyId}${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      
      const response = await apiClient(url, { method: 'GET' });
      const stats = response?.data || response || [];
      
      set({ 
        stats,
        isLoading: false,
        startDate,
        endDate
      });
      
    } catch (error: unknown) {
      console.error('Error fetching stats by company:', error);
      set({ 
        error: error instanceof Error ? error.message : 'Error al cargar estadísticas por compañía',
        isLoading: false 
      });
    }
  },

  fetchSnpStats: async (dni?: string, startDate?: string, endDate?: string) => {
    set({ isLoadingSnp: true, snpError: null });
    
    try {
      const queryParams = new URLSearchParams();
      
      // Agregar DNI si se proporciona
      if (dni) queryParams.append('dni', dni);
      
      // Agregar fechas si se proporcionan
      if (startDate) queryParams.append('start_date', startDate);
      if (endDate) queryParams.append('end_date', endDate);
      
      const url = `/api/orchestrator/snp/payments/stats${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      
      const response = await apiClient(url, { method: 'GET' });
      const snpStats = response?.data || response || [];
      
      set({ 
        snpStats,
        isLoadingSnp: false,
        startDate,
        endDate
      });
      
    } catch (error: unknown) {
      console.error('Error fetching SNP stats:', error);
      set({ 
        snpError: error instanceof Error ? error.message : 'Error al cargar estadísticas de pagos SNP',
        isLoadingSnp: false 
      });
    }
  },

  fetchCombinedStats: async (companyId?: string, dni?: string, startDate?: string, endDate?: string) => {
    
    // Ejecutar ambas peticiones en paralelo
    const promises = [];
    
    if (companyId) {
      promises.push(get().fetchStatsByCompany(companyId, startDate, endDate));
    } else {
      promises.push(get().fetchStats(undefined, startDate, endDate));
    }
    
    if (dni) {
      promises.push(get().fetchSnpStats(dni, startDate, endDate));
    }
    
    await Promise.all(promises);
  },

  setSelectedCompany: (companyId) => {
    set({ selectedCompanyId: companyId });
    
    // Recargar stats con la company seleccionada
    const { startDate, endDate } = get();
    if (companyId) {
      get().fetchStatsByCompany(companyId, startDate || undefined, endDate || undefined);
    } else {
      get().fetchStats(undefined, startDate || undefined, endDate || undefined);
    }
  },

  setDateRange: (startDate, endDate) => {
    set({ startDate, endDate });
    
    // Recargar stats con el nuevo rango de fechas
    const { selectedCompanyId } = get();
    if (selectedCompanyId) {
      get().fetchStatsByCompany(selectedCompanyId, startDate || undefined, endDate || undefined);
    } else {
      get().fetchStats(undefined, startDate || undefined, endDate || undefined);
    }
  },

  reset: () => set({ ...initialState }),
}));
