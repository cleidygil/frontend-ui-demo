import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import React, { useState } from "react"; // Importar useState
import { AlertComponent } from "@/components/Alert";
import { toast } from "sonner";
import { Branch, useBranchesStore } from "@/app/store/branches/branchesStore";

type Props = {
  reload: () => void;
  branch: Branch;
};

const DeleteBranch = ({ reload, branch }: Props) => {
  const { deleteBranch } = useBranchesStore();
  const [isDeleting, setIsDeleting] = useState(false); // Estado para controlar el loading

  const handleDelete = async () => {
    if (branch?.id) {
      setIsDeleting(true); // Comenzar proceso de eliminación
      try {
        await deleteBranch(branch.id);
        reload();
        toast.success("Sucursal eliminada exitosamente");
      } catch (error: unknown) {
        toast.error("Ocurrió un error!", {
          description: error instanceof Error ? error.message : "Comunicarse con el administrador",
        });
      } finally {
        setIsDeleting(false); // Finalizar proceso de eliminación
      }
    } else {
      toast.error("ID de sucursal no disponible");
      return;
    }
  };

  return (
    <React.Fragment>
      <AlertComponent
        triggerText="Delete Branch"
        title={`Eliminar sucursal (${branch?.name?.toUpperCase()})`}
        description={`¿Está seguro que desea eliminar la sucursal "${branch?.name}"? Esta acción no se puede deshacer.`}
        cancelText="Cancelar"
        actionText="Eliminar"
        onAction={handleDelete}
        variant="destructive"
      >
        <Button variant="ghost" size="icon" className="size-8" disabled={isDeleting}>
          <Trash2 color="#c53030" />
        </Button>
      </AlertComponent>
    </React.Fragment>
  );
};

export default DeleteBranch;