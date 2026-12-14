import * as React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModalComponent } from "@/components/Modal";
import FormBranch, { FormBranchHandle } from "./FormBranch";
import { toast } from "sonner";
import { useBranchesStore, BranchFormData } from "@/app/store/branches/branchesStore";
import { useAuth } from "@/app/context/auth-context";

type Props = {
  reload: () => void;
  companyId?: string;
  onSuccess?: () => void;
};

export default function CreateBranch({ reload, companyId, onSuccess }: Props) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const formRef = React.useRef<FormBranchHandle>(null);
  const { createBranch } = useBranchesStore();
  const { user } = useAuth();

  const handleFormSubmit = async (formData: BranchFormData) => {
    try {
      // Usar el company_id del usuario logueado
      const userCompanyId = companyId || user?.company_id;
      if (!userCompanyId) {
        toast.error("No se pudo obtener el ID de la compañía del usuario");
        return;
      }

      const response = await createBranch(formData, userCompanyId);
      if (response) {
        reload();
        onSuccess?.();
        toast.success("Sucursal creada exitosamente");
        setIsModalOpen(false);
      }
    } catch (error: unknown) {
      console.error('Error del backend:', error);
      toast.error("Ocurrió un error!", {
        description: error instanceof Error ? error.message : "Comunicarse con el administrador",
      });
    }
  };

  const handleSubmitClick = () => {
    if (formRef.current) {
      formRef.current.submit();
    }
  };

  return (
    <div>
      <Button onClick={() => setIsModalOpen(true)} className="btn-primary">
        <Plus /> Crear sucursal
      </Button>

      <ModalComponent
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Crear nueva sucursal"
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button className="btn-primary" onClick={handleSubmitClick} type="button">
              Guardar
            </Button>
          </>
        }
      >
        <FormBranch 
          onSubmit={handleFormSubmit} 
          ref={formRef}
          companyId={companyId || user?.company_id}
        />
      </ModalComponent>
    </div>
  );
}
