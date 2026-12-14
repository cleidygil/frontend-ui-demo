import { create } from 'zustand';
import apiClient from '@/app/service/client';
import { toast } from 'sonner';
import type { CompanyService } from '../companies/services/servicesStore';

/**
 * @interface BranchFormData
 * Interfaz para los datos del formulario de creación/edición de branch
 */
export interface BranchFormData {
  name: string;
  code: string;
  email: string;
  description: string;
  company_id?: string; // Opcional porque se obtiene del usuario logueado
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

/**
 * @interface BranchesState
 * Define la forma del estado que manejará el store de branches
 */
interface BranchesState {
  branches: Branch[];
  selectedBranch: Branch | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * @interface BranchesActions
 * Define las acciones que se pueden realizar para modificar el estado
 */
interface BranchesActions {
  fetchBranches: (companyId: string) => Promise<void>;
  createBranch: (branchData: BranchFormData, userCompanyId?: string) => Promise<Branch>;
  updateBranch: (id: string, branchData: Partial<BranchFormData>) => Promise<Branch>;
  deleteBranch: (id: string) => Promise<void>;
  selectBranch: (branch: Branch | null) => void;
  clearError: () => void;
  reset: () => void;
}

/**
 * Store de Zustand para gestionar el estado de las sucursales
 */
export const useBranchesStore = create<BranchesState & BranchesActions>((set) => ({
  // --- ESTADO INICIAL ---
  branches: [],
  selectedBranch: null,
  isLoading: false,
  error: null,

  // --- ACCIONES ---

  /**
   * Obtiene la lista de sucursales de una compañía específica
   */
  fetchBranches: async (companyId: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient(`/api/companies/${companyId}/branches`);
      const branches = Array.isArray(response) ? response : (response?.data || []);
      set({ branches, isLoading: false });
    } catch (e) {
      const error = e instanceof Error ? e.message : 'Error al obtener las sucursales';
      set({ isLoading: false, error });
      toast.error(error);
    }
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
   * Selecciona una sucursal para ver sus detalles o editarla
   */
  selectBranch: (branch) => set({ selectedBranch: branch }),

  /**
   * Limpia el error actual
   */
  clearError: () => set({ error: null }),

  /**
   * Resetea el store a su estado inicial
   */
  reset: () => set({
    branches: [],
    selectedBranch: null,
    isLoading: false,
    error: null,
  }),
}));
