import { create } from "zustand";
import apiClient from "@/app/service/client";
import { Banks, BanksParams } from "@/app/settings/interface/Banks";

interface BanksStore {
  banks: Banks[];
  count: number;
  loading: boolean;
  error: string | null;
  fetchBanks: (param: BanksParams) => Promise<void>;
  fetchBanksList: () => Promise<void>;
  createBanks: (body: object) => Promise<boolean>;
  updateBanks: (body: object, id: string) => Promise<boolean>;
  deleteBanks: (id: string) => Promise<boolean>;
  resetError: () => void;
}
export const useBankStore = create<BanksStore>((set, get) => ({
  banks: [],
  count: 0,
  loading: false,
  error: null,

  fetchBanks: async (param: BanksParams) => {
    set({ loading: true, error: null });
    try {
     const queryParams: Record<string, string | number | boolean> = {};
        Object.entries(param ?? {}).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams[key] = value;
          }
        });

      const response = await apiClient(
        `/api/banks/`,
        {
          method: "GET",
          params: queryParams,
        }
      );

      // Log para depuración

      if (response.status === 200) {
        // Lógica robusta para extraer los datos
        let banksData = [];
        if (Array.isArray(response.data)) {
          banksData = response.data;
        } else if (response.data && Array.isArray(response.data.data)) {
          banksData = response.data.data;
        }

        set({
          banks: banksData,
          count: banksData.total || banksData.length || 0,
          loading: false,
        });
      } else {
        throw new Error('Failed to fetch banks');
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to fetch banks";
      set({ error: errorMessage, loading: false });
    }
  },
  fetchBanksList: async () => {
    set({ loading: true, error: null });
    try {
      const response = await apiClient(`/api/banks/list`, {
        method: "GET",
      });

      if (response.status === 200) {
        // Lógica robusta para extraer los datos
        let banksData = [];
        if (Array.isArray(response.data)) {
          banksData = response.data;
        } else if (response.data && Array.isArray(response.data.data)) {
          banksData = response.data.data;
        }

        set({
          banks: banksData,
          loading: false,
        });
      } else {
        throw new Error('Failed to fetch banks list');
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to fetch banks";
      set({ error: errorMessage, loading: false });
    }
  },
  createBanks: async (body: object) => {
    set({ loading: true, error: null });

    try {
      const response = await apiClient("/api/banks/", {
        method: "POST",
        body: JSON.stringify(body),
      });

      if (response.status === 201) {
        // Actualiza la lista de bancos después de crear uno nuevo
        await get().fetchBanks({ page: 1 });
        return true;
      }
      return false;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to create bank";
      set({ error: errorMessage, loading: false });
      return false;
    }
  },
  updateBanks: async (body: object, id: string) => {
    set({ loading: true, error: null });
    try {
      const response = await apiClient(`/api/banks/${id}`, {
        method: "PUT",
        body: JSON.stringify(body),
      });

      if (response.status === 200) {
        // Actualiza la lista de bancos después de actualizar uno
        await get().fetchBanks({ page: 1 });
        return true;
      }
      return false;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to update bank";
      set({ error: errorMessage, loading: false });
      return false;
    }
  },
  deleteBanks : async (id: string) => {
    set({ loading: true, error: null });
    try {
      const response = await apiClient(`/api/banks/${id}`, {
        method: "DELETE",
      });

      if (response.status === 200) {
        // Actualiza la lista de bancos después de actualizar uno
        await get().fetchBanks({ page: 1 });
        return true;
      }
      return false;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to update bank";
      set({ error: errorMessage, loading: false });
      return false;
    }
  },
  resetError: () => set({ error: null }),
}));
