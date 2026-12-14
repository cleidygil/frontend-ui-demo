// store/authStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "../auth/interface/User";

interface AuthStoreActions {
    login: (token: string, user: User) => void;
    logout: () => void;
    reset: () => void;
    setPermissions: (permissions: string[]) => void;
}

interface AuthStoreState {
    token: string | null;
    user: User | null;
    isAuthenticated: boolean;
    permissions: string[] | null;
    roles: string[] | null;
}

const initialState: AuthStoreState = {
    token: null,
    user: null,
    isAuthenticated: false,
    permissions: [],
    roles: []
};

type AuthState = AuthStoreState & AuthStoreActions;

export const useAuthStore = create<AuthState>()(
    persist<AuthState>(
        (set) => ({
            ...initialState,
            login: (token: string, user: User) => set({ token, user, isAuthenticated: true, roles: user.roles }),
            logout: () => set({ ...initialState }),
            reset: () => set({ ...initialState }),
            setPermissions: (permissions: string[]) => set({ permissions })
        }),
        {
            name: "auth-storage",
        }
    )
);
