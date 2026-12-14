"use client";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useAuthStore } from "../store/authStore";
import type { User } from "./interface/User";

const demoUser: User = {
  id: "demo-admin",
  identification: "V-12345678",
  lastname: "Demo",
  name: "Administrador Demo",
  email: "demo@laestrella.demo",
  phone: "0414-555-0101",
  parent_id: "",
  company_id: "demo-company-1",
  is_active: true,
  is_admin: true,
  roles: ["super-admin"],
  via_roles: ["dashboard:read"],
};

export default function FormAuth() {
  const { login, setPermissions } = useAuthStore();

  const enterDemo = () => {
    login("demo-session", demoUser);
    setPermissions(["dashboard:read"]);
    toast("Bienvenido al demo", {
      description: "Los datos mostrados son ficticios.",
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-gray-600">
        Acceso de demostración con datos ficticios. No se requiere backend.
      </p>
      <Button type="button" onClick={enterDemo}>
        Ingresar al demo
      </Button>
    </div>
  );
}
