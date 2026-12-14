// stores/useUserStore.ts
import { create } from "zustand";
import { UserParams, UsersAll } from "@/app/settings/interface/Users";
import apiClient from "@/app/service/client";

interface UserState {
  users: UsersAll[];
  count: number;
  loading: boolean;
  error: string | null;
  currentPage: number;
  fetchUsers: (param: UserParams) => Promise<void>;
  fetchUsersList: () => Promise<void>;
  createUser: (body: object) => Promise<boolean>;
  updateUser: (body: object, id: string) => Promise<boolean>;
  resetError: () => void;
}

export const useUserStore = create<UserState>((set, get) => {
  return {
    users: [],
    count: 0,
    loading: false,
    error: null,
    currentPage: 1,

    fetchUsers: async (param: UserParams) => {
      set({ loading: true, error: null });
      try {
        const queryParams: Record<string, string | number | boolean> = {};
        Object.entries(param ?? {}).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            queryParams[key] = value;
          }
        });

        const response = await apiClient(
          `/api/users/`,
          {
            method: "GET",
            params: queryParams,
          }
        );

        if (response.status === 200) {
          set({
            users: response.data.data,
            count: response.data.total,
            currentPage: param.page || 1,
            loading: false,
          });
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to fetch users";
        set({ error: errorMessage, loading: false });
      }
    },
    fetchUsersList: async () => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/users/list`, {
          method: "GET",
        });

        if (response.status === 200) {
          set({
            users: response.data,
            loading: false,
          });
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to fetch users";
        set({ error: errorMessage, loading: false });
      }
    },
    createUser: async (body: object) => {
      set({ loading: true, error: null });

      try {
        const response = await apiClient("/api/users/", {
          method: "POST",
          body: JSON.stringify(body),
        });

        if (response.status === 201) {
          // Mantener la página actual después de crear un usuario
          const { currentPage } = get();
          await get().fetchUsers({ page: currentPage });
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
    updateUser: async (body: object, id: string) => {
      set({ loading: true, error: null });
      try {
        const response = await apiClient(`/api/users/${id}`, {
          method: "PUT",
          body: JSON.stringify(body),
        });

        if (response.status === 200) {
          // Mantener la página actual después de actualizar un usuario
          const { currentPage } = get();
          await get().fetchUsers({ page: currentPage });
          return true;
        }
        return false;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to update user";
        set({ error: errorMessage, loading: false });
        return false;
      }
    },
    resetError: () => set({ error: null }),
  };
});
