import * as React from "react";
import { PencilIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModalComponent } from "@/components/Modal";
import FormBranch, { FormBranchHandle } from "./FormBranch";
import { toast } from "sonner";
import { useBranchesStore, Branch, BranchFormData } from "@/app/store/branches/branchesStore";

type Props = {
  reload: () => void;
  branch: Branch;
};

export default function EditBranch({ reload, branch }: Props) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const formRef = React.useRef<FormBranchHandle>(null);
  const { updateBranch } = useBranchesStore();

  const handleFormSubmit = async (formData: BranchFormData) => {
    try {
      const response = await updateBranch(branch.id, formData);
      if (response) {
        reload();
        toast.success("Sucursal actualizada exitosamente");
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
    <>
      <Button
        variant="ghost"
        size="icon"
        className="size-8"
        onClick={() => setIsModalOpen(true)}
      >
        <PencilIcon />
      </Button>

      <ModalComponent
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Editar sucursal"
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSubmitClick} type="button">
              Actualizar
            </Button>
          </>
        }
      >
        <FormBranch 
          onSubmit={handleFormSubmit} 
          ref={formRef} 
          companyId={branch.company_id}
          data={branch}
        />
      </ModalComponent>
    </>
  );
}
