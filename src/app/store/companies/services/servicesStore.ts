import { create } from 'zustand';
import apiClient from '@/app/service/client';

/**
 * @interface Service
 * Representa un servicio general disponible en la plataforma.
 */
export interface Service {
  id: string;
  name: string;
  code?: string;
  description?: string;
  active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

/**
 * @interface CompanyBankAccount
 * Representa una cuenta bancaria de la compañía.
 */
export interface CompanyBankAccount {
  id: string;
  company_id: string;
  bank_id: string;
  number: string;
  mobile: string;
  email: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  bank: {
    id: string;
    name: string;
    acronym: string;
    code: string;
    associated: boolean;
    available: boolean;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
  };
}

/**
 * @interface CompanyService
 * Representa un servicio que ha sido asignado a una compañía específica.
 */
export interface CompanyService {
  id: string;
  service_id: string;
  company_bank_account_id: string;
  branch_id: string;
  settings: {
    rif: string;
    bankAccount: string;
    businessName: string;
    affiliateCode: string;
  };
  active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  service: Service;
  company_bank_account: CompanyBankAccount;
}

/**
 * @interface ServicesState
 * Define el estado para el store de servicios.
 */
interface ServicesState {
  companyServices: CompanyService[]; // Servicios de la compañía seleccionada
  allServices: Service[]; // Lista de todos los servicios para filtros/formularios
  isLoading: boolean;
  error: string | null;
  pagination: Record<string, unknown> | null;
}

/**
 * @interface ServicesActions
 * Define las acciones para el store de servicios.
 */
interface ServicesActions {
  fetchCompanyServices: (companyId: string, queryParams?: string) => Promise<void>;
  fetchAllServices: (queryParams?: Record<string, string | number | boolean>) => Promise<void>;
  assignServicesToCompany: (companyId: string, serviceIds: string[]) => Promise<void>;
}

/**
 * `useServicesStore`
 * Hook de Zustand para gestionar el estado de los servicios.
 */
export const useServicesStore = create<ServicesState & ServicesActions>((set, get) => ({
  // --- ESTADO INICIAL ---
  companyServices: [],
  allServices: [],
  isLoading: false,
  error: null,
  pagination: null,

  // --- ACCIONES ---

  /**
   * Obtiene los servicios asociados a una compañía específica.
   */
  fetchCompanyServices: async (companyId: string, queryParams?: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiClient(`/api/orchestrator/services/service-configurations?branch_id=${companyId}${queryParams ? `&${queryParams}` : ''}`);
      const services = response.data?.data || response.data || [];
      const pagination = response.data?.pagination || null;

      // Eliminar duplicados basándose en el ID del servicio
      const uniqueServicesMap = new Map<string, CompanyService>();
      services.forEach((s: CompanyService) => {
        // Asegurarse de que el servicio y su ID existen para evitar errores
        if (s.service && s.service.id) {
          uniqueServicesMap.set(s.service.id, s);
        }
      });
      const uniqueServices = Array.from(uniqueServicesMap.values());

      set({ companyServices: uniqueServices, pagination, isLoading: false });
    } catch (err: unknown) {
      const error = err instanceof Error ? err.message : `Error al obtener los servicios para la compañía ${companyId}`;
      set({ isLoading: false, error });
    }
  },

  /**
   * Obtiene una lista de todos los servicios disponibles en el sistema.
   * Permite filtros y paginación a través de queryParams.
   */
  fetchAllServices: async (queryParams: Record<string, string | number | boolean> = {}) => {
    set({ isLoading: true, error: null });
    try {
      // Construye los parámetros de la consulta dinámicamente
      const params = new URLSearchParams();
      const finalParams = { limit: 1000, page: 1, ...queryParams }; // Mantiene el default de traer muchos

      Object.entries(finalParams).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, String(value));
        }
      });

      const response = await apiClient(`/api/services?${params.toString()}`);
      const services = response.data?.data || response.data || [];
      const pagination = response.data?.pagination || null;
      set({ allServices: services, pagination, isLoading: false });
    } catch (e) {
      const error = e instanceof Error ? e.message : 'Error al obtener todos los servicios';
      set({ isLoading: false, error });
    }
  },

  assignServicesToCompany: async (companyId, serviceIds) => {
    set({ isLoading: true, error: null });
    try {
      await apiClient('/api/services/service-configurations', {
        method: 'POST',
        body: JSON.stringify({
          branch_id: companyId,
          services: serviceIds,
        }),
      });
      await get().fetchCompanyServices(companyId);
    } catch (e) {
      const error = e instanceof Error ? e.message : 'Error al asignar los servicios';
      set({ isLoading: false, error });
      throw e;
    }
  },
}));
