import { DeviceParams } from "@/app/devices/interfaces/devices";
import apiClient from "@/app/service/client";
import { create } from "zustand";

export interface Warehouses {
  id: string;
  device_id: string;
  model_id: string;
  serial: string;
  mac_address: string;
  price: number;
  manufacturer: string;
  company_id: string;
  branch_id: string;
  bank_id: string;
  status: string;
  notes: string;
}

interface WarehouseStoreState {
  warehouses: Warehouses[];
  count: number;
  loading: boolean;
  error: string | null;
}

interface WarehouseActions {
  fetchWarehouses: (param?: DeviceParams) => Promise<void>;
  createWarehouse: (body: object) => Promise<boolean>;
  updateWarehouse: (body: object, id: string) => Promise<boolean>;
  deleteWarehouse: (id: string) => Promise<boolean>;
  resetError: () => void;
}

export const useWarehouseStore = create<WarehouseStoreState & WarehouseActions>(
  (set, get) => ({
    warehouses: [],
    count: 0,
    loading: false,
    error: null,

    fetchWarehouses: async (param?: DeviceParams) => {
      set({ loading: true, error: null });
      try {
        const queryParams: Record<string, string | number | boolean> = {};
        Object.entries(param ?? {}).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams[key] = value;
          }
        });

        const response = await apiClient(`/api/warehouse/inventories`, {
          method: "GET",
          params: queryParams,
        });

        if (response.data && Array.isArray(response.data.data)) {
          set({
            warehouses: response.data.data,
            count: response.data.count || 0,
            loading: false,
          });
        } else {
          set({ warehouses: [], count: 0, loading: false });
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to fetch Warehouses";
        set({ error: errorMessage, loading: false });
      }
    },

    createWarehouse: async (body: object) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/warehouse/inventories`, {
          method: "POST",
          body: JSON.stringify(body),
        });

        if (response.status === 201) {
          await get().fetchWarehouses();
          return true;
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to create Warehouse";
        set({ error: errorMessage, loading: false });
      }
      return false;
    },

    updateWarehouse: async (body: object, id: string) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/warehouse/inventories/${id}`, {
          method: "PUT",
          body: JSON.stringify(body),
        });
        if (response.status === 200) {
          await get().fetchWarehouses();
          return true;
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to update Warehouse";
        set({ error: errorMessage, loading: false });
      }
      return false;
    },

    deleteWarehouse: async (id: string) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/warehouse/inventories/${id}`, {
          method: "DELETE",
        });
        if (response.status === 200) {
          await get().fetchWarehouses();
          return true;
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to delete Warehouse";
        set({ error: errorMessage, loading: false });
      }
      return false;
    },

    resetError: () => {
      set({ error: null, loading: false });
    },
  })
);