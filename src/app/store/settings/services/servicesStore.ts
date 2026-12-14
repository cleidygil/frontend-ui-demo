// stores/useServicestore.ts
import { create } from "zustand";
import apiClient from "@/app/service/client";
import { ServiceParams, Services } from "@/app/settings/interface/Service";

interface ServiceStore {
  services: Services[];
  serviceID: Services | undefined;
  count: number;
  loading: boolean;
  error: string | null;
}

interface ServiceActions {
  fetchServices: (param: ServiceParams) => Promise<void>;
  fetchServicesList: () => Promise<void>;
  createService: (body: object) => Promise<boolean>;
  updateService: (body: object, id: string) => Promise<boolean>;
  fetchPriceService: (id: string) => Promise<void>;
  createPrice: (body: object, id: string) => Promise<boolean>;
  resetError: () => void;
}

export const useServiceStore = create<ServiceStore & ServiceActions>(
  (set, get) => {
    return {
      services: [],
      count: 0,
      loading: false,
      error: null,
      serviceID: undefined,

      fetchServices: async (param: ServiceParams) => {
        set({ loading: true, error: null });
        try {
          const queryParams: Record<string, string | number | boolean> = {};
          Object.entries(param ?? {}).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
              queryParams[key] = value;
            }
          });
          const response = await apiClient(`/api/services/`, {
            method: "GET",
            params: queryParams,
          });
          let servicesData = [];
          let totalCount = 0;

          if (Array.isArray(response.data)) {
            servicesData = response.data;
            totalCount = response.data.length;
          } else if (response.data && Array.isArray(response.data.data)) {
            servicesData = response.data.data;
            totalCount = response.data.count || response.data.data.length;
          }

          set({
            services: servicesData,
            count: totalCount,
            loading: false,
          });
          if (response.status === 200) {
          }
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to fetch Services";
          set({ error: errorMessage, loading: false });
        }
      },
      fetchServicesList: async () => {
        set({ loading: true, error: null });
        try {
          const response = await apiClient(`/api/services/list`, {
            method: "GET",
          });

          if (response.status === 200) {
            set({
              services: response.data,
              loading: false,
            });
          }
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to fetch Services";
          set({ error: errorMessage, loading: false });
        }
      },
      createService: async (body: object) => {
        set({ loading: true, error: null });

        try {
          const response = await apiClient("/api/services/", {
            method: "POST",
            body: JSON.stringify(body),
          });

          if (response.status === 201) {
            // Actualiza la lista de usuarios después de crear uno nuevo
            await get().fetchServices({ page: 1 });
            return true;
          }
          return false;
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to create user";
          set({ error: errorMessage, loading: false });
          return false;
        }
      },
      updateService: async (body: object, id: string) => {
        set({ loading: true, error: null });
        try {
          const response = await apiClient(`/api/services/${id}`, {
            method: "PUT",
            body: JSON.stringify(body),
          });

          if (response.status === 200) {
            // Actualiza la lista de usuarios después de crear uno nuevo
            await get().fetchServices({ page: 1 });
            return true;
          }
          return false;
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to create user";
          set({ error: errorMessage, loading: false });
          return false;
        }
      },
      fetchPriceService: async (id: string) => {
        set({ loading: true, error: null });
        try {
          const response = await apiClient(`/api/services/${id}`, {
            method: "GET",
          });
          set({
            serviceID: response.data,
            count: response.data.length,
            loading: false,
          });
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to create user";
          set({ error: errorMessage, loading: false });
        }
      },
      createPrice: async (body: object, id: string) => {
        set({ loading: true, error: null });

        try {
          const response = await apiClient(`/api/services/${id}/prices`, {
            method: "POST",
            body: JSON.stringify(body),
          });

          if (response.status === 201) {
            await get().fetchPriceService(id);
            // Actualiza la lista de usuarios después de crear uno nuevo
            return true;
          }
          return false;
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to create user";
          set({ error: errorMessage, loading: false });
          return false;
        }
      },
      resetError: () => set({ error: null }),
    };
    
  }
);
