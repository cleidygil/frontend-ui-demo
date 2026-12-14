import { DeviceParams, Devices } from "@/app/devices/interfaces/devices";
import apiClient from "@/app/service/client";
import { create } from "zustand";

interface DevicesStore {
  devices: Devices[];
  deviceID: Devices | undefined;
  count: number;
  loading: boolean;
  error: string | null;
}
interface DevicesActions {
  fetchDevices: (param?: DeviceParams) => Promise<void>;
  fetchDevicesList: () => Promise<void>;
  createDevice: (body: object) => Promise<boolean>;
  updateDevice: (body: object, id: string) => Promise<boolean>;
  deleteDevice: (id: string) => Promise<boolean>;
  resetError: () => void;
}

export const useDevicesStore = create<DevicesStore & DevicesActions>(
  (set, get) => {
    return {
      devices: [],
      count: 0,
      loading: false,
      error: null,
      deviceID: undefined,

      fetchDevices: async (param?: DeviceParams) => {
        set({ loading: true, error: null });
        try {
          const queryParams: Record<string, string | number | boolean> = {};
          Object.entries(param ?? {}).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
              queryParams[key] = value;
            }
          });
          const response = await apiClient(`/api/devices/`, {
            method: "GET",
            params: queryParams,
          });
          let devicesData = [];
          if (Array.isArray(response.data)) {
            devicesData = response.data;
          } else if (response.data && Array.isArray(response.data.data)) {
            devicesData = response.data.data;
          }
          set({
            devices: devicesData,
            count: response.data.total || devicesData.length || 0,
            loading: false,
          });
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to fetch Devices";
          set({ error: errorMessage, loading: false });
        }
      },

      fetchDevicesList: async () => {
        set({ loading: true, error: null });
        try {
          const response = await apiClient(`/api/devices/`, { method: "GET" });

          set({
            devices: response.data,
            count: response.data.length,
            loading: false,
          });
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to fetch Devices List";
          set({ error: errorMessage, loading: false });
        }
      },

      createDevice: async (body) => {
        set({ loading: true, error: null });
        try {
          const response = await apiClient(`/api/devices/`, {
            method: "POST",
            body: JSON.stringify(body),
          });

          if (response.status === 201) {
            await get().fetchDevices();
            return true;
          }
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to create Device";
          set({ error: errorMessage, loading: false });
        }
        return false;
      },

      updateDevice: async (body, id) => {
        set({ loading: true, error: null });
        try {
          const response = await apiClient(`/api/devices/${id}`, {
            method: "PUT",
            body: JSON.stringify(body),
          });

          if (response.status === 200) {
            await get().fetchDevices();

            return true;
          }
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to update Device";
          set({ error: errorMessage, loading: false });
        }
        return false;
      },
      deleteDevice: async (id) => {
        set({ loading: true, error: null });
        try {
          const response = await apiClient(`/api/devices/${id}`, {
            method: "DELETE",
          });

          if (response.status === 200) {
            await get().fetchDevices();
            return true;
          }
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to delete Device";
          set({ error: errorMessage, loading: false });
        }
        return false;
      },
      resetError: () => {
        set({ error: null, loading: false });
      },
      fetchManufacturerlist: async () => {
        set({ loading: true, error: null });
        try {
          const response = await apiClient(`/api/devices/manufacturers/list`, {
            method: "GET",
          });

          if (response.status === 200) {
            await get().fetchDevices();
            return true;
          }
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to delete Device";
          set({ error: errorMessage, loading: false });
        }
        return false;
      },
      fetchManufacturer: async () => {
        set({ loading: true, error: null });
        try {
          const response = await apiClient(`/api/devices/manufacturers`, {
            method: "GET",
          });

          if (response.status === 200) {
            await get().fetchDevices();
            return true;
          }
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to delete Device";
          set({ error: errorMessage, loading: false });
        }
        return false;
      },
      CreateManufacturer: async (body: object) => {
        set({ loading: true, error: null });
        try {
          const response = await apiClient(`/api/devices/manufacturers`, {
            method: "POST",
            body: JSON.stringify(body),
          });

          if (response.status === 200) {
            await get().fetchDevices();
            return true;
          }
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to delete Device";
          set({ error: errorMessage, loading: false });
        }
        return false;
      },
      UpdateManufacturer: async (manufacturer_id: string, body: object) => {
        set({ loading: true, error: null });
        try {
          const response = await apiClient(`/api/devices/manufacturers/${manufacturer_id}`, {
            method: "PUT",
            body: JSON.stringify(body),
          });

          if (response.status === 200) {
            await get().fetchDevices();
            return true;
          }
        } catch (err) {
          const errorMessage =
            err instanceof Error ? err.message : "Failed to delete Device";
          set({ error: errorMessage, loading: false });
        }
        return false;
      },
    };
  }
);
