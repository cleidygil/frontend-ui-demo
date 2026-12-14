"use client";

import { createContext, useContext, useMemo } from "react";
import { useAuthStore } from "../store/authStore";
import { User } from "../auth/interface/User";
import { resetAllStores } from "../store/resetStores";

interface AuthContextType {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  logout: () => void;
  permissions: string[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { token, logout: authLogout, user, isAuthenticated, permissions } =
    useAuthStore();

  // wrapper que limpia todos los stores
  const logout = () => {
    authLogout();
    resetAllStores();
  };

  const contextValue = useMemo(
    () => ({
      token,
      user,
      isAuthenticated,
      logout,
      permissions: permissions ?? [],
    }),
    [token, user, isAuthenticated, permissions]
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
};
