"use client";
import React, { FC, PropsWithChildren, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/auth-context";
import AdminLayout from "@/components/AdminLayout";
import Loading from "@/components/Loading";

const DashboardLayout: FC<PropsWithChildren> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Si el estado de autenticación está resuelto y es falso, redirigir.
    if (isAuthenticated === false) {
      router.replace("/auth");
    }
  }, [isAuthenticated, router]);

  // Mientras se determina el estado o si el usuario no está autenticado, mostrar un loader.
  // Esto evita un "flash" del contenido protegido antes de la redirección.
  if (!isAuthenticated) {
    return <Loading />;
  }

  // Si el usuario está autenticado, mostrar el layout y el contenido.
  return <AdminLayout>{children}</AdminLayout>;
};

export default DashboardLayout;
