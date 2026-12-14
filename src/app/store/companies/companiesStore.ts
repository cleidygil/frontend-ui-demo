import { create } from 'zustand';
import apiClient from '@/app/service/client';
import { toast } from 'sonner';
import type { CompanyService } from './services/servicesStore';

/**
 * @interface Company
 * Interfaz consolidada para representar una compañía.
 * Combina las propiedades de las distintas definiciones encontradas en el proyecto.
 */
export interface Company {
  company_bank_accounts?: CompanyBankAccount[];
  id: string;
  name: string;
  identification: string;
  email?: string;
  phone?: string;
  mobile?: string;
  fiscal_address?: string;
  active?: boolean;
  branches?: Branch[];
}

interface CompanyPaymentMethodPayload {
  company_id: string;
  bank_id: string;
  payment_method_id: string;
  is_main?: boolean;
  mobile?: string;
  account_number?: string;
  email?: string;
}

export interface CompanyBankAccount {
  id: string;
  number?: string;
}

/**
 * @interface Branch
 * Interfaz para representar una sucursal completa
 */
export interface Branch {
  id: string;
  name: string;
  code: string;
  email: string;
  description: string;
  company_id: string;
  branch_services?: CompanyService;
  created_at?: string;
  updated_at?: string;
}

export interface BranchFormData {
  name: string;
  code: string;
  email: string;
  description: string;
  company_id?: string; // Opcional porque se obtiene del usuario logueado
}
/**
 * @interface CompaniesState
 * Define la forma del estado que manejará el store de compañías.
 */
interface CompaniesState {
  companies: Company[];
  selectedCompany: Company | null;
  selectedBranch: Branch | null;
  companyInfo: Company | null;
  branches: Branch[];
  isLoading: boolean;
  error: string | null;
}

/**
 * @interface CompaniesActions
 * Define las acciones que se pueden realizar para modificar el estado.
 */
interface CompaniesActions {
  fetchCompanies: () => Promise<void>;
  fetchCompaniesList: () => Promise<void>;
  addCompany: (companyData: Omit<Company, 'id'>) => Promise<Company>;
  selectCompany: (company: Company | null) => void;
  fetchCompanyById: (id: string) => Promise<Company | null>;
  addCompanyPaymentMethod: (
    payload: CompanyPaymentMethodPayload,
    onSuccessCallback?: () => void
  ) => Promise<void>;
  fetchCompanyInfo: (companyId: string) => Promise<Company>;

  // sede
   fetchBranches: (companyId: string) => Promise<Company>;
    createBranch: (branchData: BranchFormData, userCompanyId?: string) => Promise<Branch>;
    updateBranch: (id: string, branchData: Partial<BranchFormData>) => Promise<Branch>;
    deleteBranch: (id: string) => Promise<void>;
    selectBranch: (branch: Branch | null) => void;
  reset: () => void;
}

/**
 * `useCompaniesStore`
 * Hook de Zustand para gestionar el estado de las compañías.
 * Incluye estado para la lista de compañías, carga y errores,
 * y acciones asíncronas para interactuar con una API.
 */
export const useCompaniesStore = create<CompaniesState & CompaniesActions>((set, get) => ({
  // --- ESTADO INICIAL ---
  companies: [],
  branches:[],
  selectedCompany: null,
  companyInfo: null,
  selectedBranch: null,
  isLoading: false,
  error: null,

  // --- ACCIONES ---

  /**
   * Selecciona una compañía para ver sus detalles o editarla.
   */
  selectCompany: (company) => set({ selectedCompany: company }),
  selectBranch: (branch) => set({ selectedBranch: branch }),

  /**
   * Obtiene la lista de compañías para el listado principal (puede ser paginada en el futuro).
   */
  fetchCompanies: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient('/api/orchestrator/companies/list');
      const companies = Array.isArray(response) ? response : (response && Array.isArray(response.data) ? response.data : []);
      set({ companies, isLoading: false });
    } catch (e) {
      const error = e instanceof Error ? e.message : 'Error al obtener las compañías';
      set({ isLoading: false, error });
    }
  },

  /**
   * Obtiene la lista completa de compañías con sus detalles para usar en selectores.
   */
  fetchCompaniesList: async () => {
    set({ isLoading: true, error: null });
    try {
      // Este endpoint debería devolver las compañías con sus cuentas bancarias
      const response = await apiClient('/api/orchestrator/companies/list');
      console.log('Respuesta de la API para fetchCompaniesList:', response);
      const companies = response.data || []; 
      set({ companies, isLoading: false });
    } catch (e) {
      const error = e instanceof Error ? e.message : 'Error al obtener la lista de compañías';
      set({ isLoading: false, error });
    }
  },

  // /**
  //  * Obtiene los detalles de una compañía por su ID y la establece como seleccionada.
  //  * Primero intenta encontrarla en el estado local para una carga rápida.
  //  */
  fetchCompanyById: async (id: string) => {
    set({ isLoading: true, error: null, branches: [] });

    // Optimización: buscar en la lista existente primero
    const existingCompany = get().companies.find(c => c.id === id);
    if (existingCompany && existingCompany.branches) {
      set({ selectedCompany: existingCompany, branches: existingCompany.branches, isLoading: false });
      return existingCompany;
    }

    try {
      const response = await apiClient(`/api/companies/${id}`);
      const fetchedCompany = response.data || response;
      const branches = fetchedCompany.branches || [];
      set({ selectedCompany: fetchedCompany, branches, isLoading: false });
      return fetchedCompany;
    } catch (e) { 
      const error = e instanceof Error ? e.message : `Error al obtener la compañía con ID ${id}`;
      set({ isLoading: false, error });
      return null;
    }
  },

  addCompany: async (companyData) => {
    let newCompany: Company | null = null; // Definir fuera del try para que sea accesible en el return
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient('/api/companies', {
        method: 'POST',
        body: JSON.stringify(companyData),
      });
      newCompany = response.data; // Tu API devuelve el objeto creado en la propiedad `data`
      set(state => ({
        companies: [...state.companies, newCompany!],
        isLoading: false
      }));

    } catch (e) {
      const error = e instanceof Error ? e.message : 'Error al registrar la compañía';
      set({ isLoading: false, error });
      // Lanza el error para que el formulario pueda capturarlo si es necesario
      throw new Error(error);
    }
    // Retorna la nueva compañía si la operación fue exitosa
    if (!newCompany) {
        throw new Error('La compañía no pudo ser creada');
    }
    return newCompany;
  },

  addCompanyPaymentMethod: async (payload, onSuccessCallback) => {
    set({ isLoading: true, error: null });
    try {
      await apiClient('/api/companies/company-payment-methods', { 
        method: 'POST', 
        body: JSON.stringify(payload)
      });
      
      set({ isLoading: false });
      toast.success('Cuenta afiliada agregada con éxito');
      
      if (onSuccessCallback) {
        onSuccessCallback();
      }

    } catch (error: unknown) {
      let errorMessage = 'Ocurrió un error inesperado.';
      if (typeof error === 'object' && error !== null && 'response' in error) {
        const response = error.response;
        const data =
          typeof response === 'object' && response !== null && 'data' in response
            ? response.data
            : null;
        const errors =
          typeof data === 'object' && data !== null && 'errors' in data
            ? data.errors
            : null;
        const message =
          typeof data === 'object' && data !== null && 'message' in data &&
          typeof data.message === 'string'
            ? data.message
            : null;
        errorMessage = message || 'Error al agregar la cuenta';
        if (errors) {
          const firstError = Object.values(errors).find(
            (value): value is string[] => Array.isArray(value) && value.every(item => typeof item === 'string')
          )?.[0];
          if (firstError) errorMessage = firstError;
        }
      } else if (
        typeof error === 'object' &&
        error !== null &&
        'request' in error
      ) {
        errorMessage = 'No se pudo conectar con el servidor.';
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }
      
      set({ isLoading: false, error: errorMessage });
      toast.error(errorMessage);
    }
  },

  fetchCompanyInfo: async (companyId: string): Promise<Company> => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient(`/api/orchestrator/companies/${companyId}`, {
        method: 'GET',
      });
      
      // La API devuelve los datos directamente en response, no en response.data
      const company = response;
      set({ companyInfo: company, isLoading: false });
      
      return company;
    } catch (e) {
      const error = e instanceof Error ? e.message : 'Error al obtener información de la compañía';
      set({ isLoading: false, error });
      throw new Error(error);
    }
  },

  fetchBranches: async (companyId: string) => {
    let newCompany: Company | null = null; // Definir fuera del try para que sea accesible en el return
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient(`/api/companies/branches/${companyId}`, {
        method: 'POST',
      });
      newCompany = response.data; // Tu API devuelve el objeto creado en la propiedad `data`
      set(state => ({
        companies: [...state.companies, newCompany!],
        isLoading: false
      }));

    } catch (e) {
      const error = e instanceof Error ? e.message : 'Error al registrar la Sucursal';
      set({ isLoading: false, error });
      // Lanza el error para que el formulario pueda capturarlo si es necesario
      throw new Error(error);
    }
    // Retorna la nueva compañía si la operación fue exitosa
    if (!newCompany) {
        throw new Error('La Sucursal no pudo ser creada');
    }
    return newCompany;
  },
   /**
   * Crea una nueva sucursal
   * Usa el endpoint POST /api/companies/branches
   */
   createBranch: async (branchData: BranchFormData, userCompanyId?: string) => {
    set({ isLoading: true, error: null });
    try {
      // Preparar el payload con el company_id del usuario logueado si no se proporciona
      const payload = {
        company_id: userCompanyId || branchData.company_id,
        code: branchData.code,
        name: branchData.name,
        email: branchData.email,
        description: branchData.description,
      };

      const response = await apiClient('/api/companies/branches', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      
      const newBranch = response.data || response;
      
      set(state => ({
        branches: [...state.branches, newBranch],
        isLoading: false
      }));
      
      toast.success('Sucursal creada exitosamente');
      return newBranch;
    } catch (e) {
      const error = e instanceof Error ? e.message : 'Error al crear la sucursal';
      set({ isLoading: false, error });
      toast.error(error);
      throw new Error(error);
    }
  },
  /**
   * Actualiza una sucursal existente
   */
  updateBranch: async (id: string, branchData: Partial<BranchFormData>) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient(`/api/companies/branches/${id}`, {
        method: 'PUT',
        body: JSON.stringify(branchData),
      });
      
      const updatedBranch = response.data || response;
      
      set(state => ({
        branches: state.branches.map(branch => 
          branch.id === id ? updatedBranch : branch
        ),
        selectedBranch: state.selectedBranch?.id === id ? updatedBranch : state.selectedBranch,
        isLoading: false
      }));
      
      toast.success('Sucursal actualizada exitosamente');
      return updatedBranch;
    } catch (e) {
      const error = e instanceof Error ? e.message : 'Error al actualizar la sucursal';
      set({ isLoading: false, error });
      toast.error(error);
      throw new Error(error);
    }
  },

  /**
   * Elimina una sucursal
   */
  deleteBranch: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await apiClient(`/api/companies/branches/${id}`, {
        method: 'DELETE',
      });
      
      set(state => ({
        branches: state.branches.filter(branch => branch.id !== id),
        selectedBranch: state.selectedBranch?.id === id ? null : state.selectedBranch,
        isLoading: false
      }));
      
      toast.success('Sucursal eliminada exitosamente');
    } catch (e) {
      const error = e instanceof Error ? e.message : 'Error al eliminar la sucursal';
      set({ isLoading: false, error });
      toast.error(error);
      throw new Error(error);
    }
  },



  
  /**
   * Resetea el store a su estado inicial
   */
  reset: () => set({
    companies: [],
  selectedCompany: null,
  companyInfo: null,
  selectedBranch: null,
  branches: [],
  isLoading: false,
  error: null,
  }),
}));
