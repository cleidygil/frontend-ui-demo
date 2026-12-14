import { Model, ModelParams } from "@/app/devices/interfaces/model";
import apiClient from "@/app/service/client";
import { create } from "zustand";

interface ModelStore {
  models: Model[];
  selectedModel: Model | null;
  loading: boolean;
  error: string | null;
  count: number;
}
interface ModelActions {
  fetchModels: (params?: ModelParams) => Promise<void>;
  fetchModelById: (id: string) => Promise<void>;
  fetchModelList: () => Promise<void>;
  createModel: (body: object) => Promise<boolean>;
  updateModel: (body: object, id: string) => Promise<boolean>;
  deleteModel: (id: string) => Promise<boolean>;
  resetError: () => void;
}
export const useModelStore = create<ModelStore & ModelActions>((set, get) => {
  return {
    models: [],
    selectedModel: null,
    loading: false,
    error: null,
    count: 0,
    fetchModels: async (param?: ModelParams) => {
      set({ loading: true, error: null });
      try {
        const queryParams: Record<string, string | number | boolean> = {};
        Object.entries(param ?? {}).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams[key] = value;
          }
        });
        const response = await apiClient(`/api/devices/device-models`, {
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
    fetchModelList: async () => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/devices/device-models/list`, {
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
    fetchModelById: async (id: string) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/devices/device-models/${id}`, {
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
    createModel: async (body: object) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/devices/device-models`, {
          method: "POST",
          body: JSON.stringify(body),
        });
        if (response.status === 201) {
          await get().fetchModels();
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

    updateModel: async (body: object, id: string) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/devices/device-models/${id}`, {
          method: "PUT",
          body: JSON.stringify(body),
        });
        if (response.status === 200) {
          await get().fetchModels();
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
    deleteModel: async (id: string) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/devices/device-models/${id}`, {
          method: "DELETE",
        });
        if (response.status === 200) {
          await get().fetchModels();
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
