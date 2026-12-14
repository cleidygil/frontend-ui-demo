import { create } from 'zustand';
import apiClient from '@/app/service/client';

// Interface para los parámetros de la API
export interface ServiceParams {
  page?: number;
  limit?: number;
  search?: string;
  // Otros parámetros que la API de servicios pueda aceptar
}

// Interface para un solo servicio
export interface Service {
  id: number;
  name: string;
  description: string;
  // Otros campos del servicio
  [key: string]: unknown; // Para flexibilidad
}

// Interface para el estado del store
interface ServiceStore {
  services: Service[];
  count: number;
  loading: boolean;
  error: string | null;
}

// Interface para las acciones del store
interface ServiceActions {
  fetchServices: (params?: ServiceParams) => Promise<void>;
  resetError: () => void;
}

// Creación del store de servicios
export const useServiceStore = create<ServiceStore & ServiceActions>((set) => ({
  // Estado inicial
  services: [],
  count: 0,
  loading: false,
  error: null,

  // Acción para buscar los servicios
  fetchServices: async (params = {}) => {
    set({ loading: true, error: null });
    try {
      // Construir los query params, ignorando valores nulos, indefinidos o vacíos
      const queryParams: Record<string, string | number | boolean> = {};
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams[key] = value;
        }
      });

      const response = await apiClient('/api/services/', {
        method: 'GET',
        params: queryParams,
      });

      let servicesData = [];
      let servicesCount = 0;

      // Adaptarse a diferentes formatos de respuesta de la API
      if (Array.isArray(response.data)) {
        servicesData = response.data;
        servicesCount = response.data.length;
      } else if (response.data && Array.isArray(response.data.data)) {
        servicesData = response.data.data;
        servicesCount = response.data.count || response.data.data.length || 0;
      }

      set({
        services: servicesData,
        count: servicesCount,
        loading: false,
      });
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Error al cargar los servicios';
      set({ error: errorMessage, loading: false });
    }
  },

  // Acción para limpiar los errores
  resetError: () => {
    set({ error: null });
  },
}));