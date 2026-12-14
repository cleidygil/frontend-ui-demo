import { Manufacture, ManufactureParams } from "@/app/devices/interfaces/manufacture";
import apiClient from "@/app/service/client";
import { create } from "zustand";

interface ManufactureStore {
  models: Manufacture[];
  selectedModel: Manufacture | null;
  loading: boolean;
  error: string | null;
  count: number;
}
interface ManufactureActions {
  fetchManufactures: (params?: ManufactureParams) => Promise<void>;
  fetchManufactureById: (id: string) => Promise<void>;
  fetchManufactureList: () => Promise<void>;
  createManufacture: (body: object) => Promise<boolean>;
  updateManufacture: (body: object, id: string) => Promise<boolean>;
  deleteManufacture: (id: string) => Promise<boolean>;
  resetError: () => void;
}
export const useManufactureStore = create<ManufactureStore & ManufactureActions>((set, get) => {
  return {
    models: [],
    selectedModel: null,
    loading: false,
    error: null,    
    count: 0,
    fetchManufactures: async (param?: ManufactureParams) => {
      set({ loading: true, error: null });
      try {
        const queryParams: Record<string, string | number | boolean> = {};
        Object.entries(param ?? {}).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams[key] = value;
          }
        });
        const response = await apiClient(`/api/devices/manufacturers`, {
          method: "GET",
          params: queryParams,
        });
        let modelData = [];
        if (Array.isArray(response.data)) {
          modelData = response.data;
        } else if (response.data && Array.isArray(response.data.data)) {
          modelData = response.data.data;
        }
        set({
          models: modelData,
          count: response.data.total || modelData.length || 0,
          loading: false,
        });
      } catch (error) {
        set({
          error:
            error instanceof Error ? error.message : "Failed to fetch models",
          loading: false,
        });
      }
    },
    fetchManufactureList: async () => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/devices/manufacturers/list`, {
          method: "GET",
        });
        let modelData = [];
        if (Array.isArray(response.data)) {
          modelData = response.data;
        } else if (response.data && Array.isArray(response.data.data)) {
          modelData = response.data.data;
        }
        set({
          models: modelData,
          count: response.data.total || modelData.length || 0,
          loading: false,
        });
      } catch (error) {
        set({
          error:
            error instanceof Error ? error.message : "Failed to fetch models",
          loading: false,
        });
      }
    },
    fetchManufactureById: async (id: string) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/devices/manufacturers/${id}`, {
          method: "GET",
        });
        set({ selectedModel: response.data, loading: false });
      } catch (error) {
        set({
          error:
            error instanceof Error ? error.message : "Failed to fetch model",
          loading: false,
        });
      }
    },
    createManufacture: async (body: object) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/devices/manufacturers`, {
          method: "POST",
          body: JSON.stringify(body),
        });
        if (response.status === 201) {
          await get().fetchManufactures();
          return true;
        }
      } catch (error) {
        set({
          error:
            error instanceof Error ? error.message : "Failed to create model",
          loading: false,
        });
      }
      return false;
    },

    updateManufacture: async (body: object, id: string) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/devices/manufacturers/${id}`, {
          method: "PUT",
          body: JSON.stringify(body),
        });
        if (response.status === 200) {
          await get().fetchManufactures();
          return true;
        }
      } catch (error) {
        set({
          error:
            error instanceof Error ? error.message : "Failed to update model",
          loading: false,
        });
      }
      return false;
    },
    deleteManufacture: async (id: string) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/devices/manufacturers/${id}`, {
          method: "DELETE",
        });
        if (response.status === 200) {
          await get().fetchManufactures();
          return true;
        }
      } catch (error) {
        set({
          error:
            error instanceof Error ? error.message : "Failed to delete model",
          loading: false,
        });
      }
      return false;
    },
    resetError: () => {
      set({ error: null, loading: false });
    },
  };
});
