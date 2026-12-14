import * as React from "react";
import { toast } from "sonner";
import { AlertComponent } from "@/components/Alert";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useBankStore } from "@/app/store/settings/banks/bankStore";
import { Banks } from "../../interface/Banks";
type Props = {
  reload: () => void;
  data?: Banks;
};

export const DeleteBanks = ({ data }: Props) => {
  const { deleteBanks } = useBankStore();
  const handleDelete = async () => {
    if (data?.id) {
      deleteBanks(data.id)
        .then((response) => {
          if (response) {
            toast.success("Banco eliminado");
          }
        })
        .catch((error) => {
          toast.error("Ocurrio un error!", {
            description: error.message || "Comunicarse con el administrador",
          });
        });
    } else {
      // Handle the case where data.id is undefined, e.g., show an error or return early
      toast.error("ID de banco no disponible");
      return;
    }
  };
  // Lógica para eliminar la cuenta
  return (
    <React.Fragment>
      <AlertComponent
        triggerText="Delete Account"
        title={
          "Eliminar el banco  (" +
          data?.name.toLocaleUpperCase() +
          ")"
        }
        description={`¿Está seguro que desea ELIMINAR este banco?`}
        cancelText="Cancelar"
        actionText="Aceptar"
        onAction={handleDelete}
        variant="default"
      >
        <Button variant="ghost" size="icon" className="size-8" disabled={data?.associated}>
         <Trash2 color="red"/>
        </Button>
      </AlertComponent>
    </React.Fragment>
  );
};
