import { Button } from "@/components/ui/button";
import { Ban, Check } from "lucide-react";
import React from "react";
import { UsersAll } from "../../interface/Users";
import { AlertComponent } from "@/components/Alert";
import { toast } from "sonner";
import { useServiceStore } from "@/app/store/settings/services/servicesStore";
type Props = {
  reload: () => void;
  data?: UsersAll;
};
const ChangeStatus = ({  data }: Props) => {
  const { updateService } = useServiceStore();
  const handleDelete = async () => {
    const body = {
      active: !data?.active,
    };
  if (data?.id) {
       updateService(body, data.id)
         .then((response) => {
           if (response) {
             toast.success("Usuario actualizado");
           }
         })
         .catch((error) => {
           toast.error("Ocurrio un error!", {
             description: error.message || "Comunicarse con el administrador",
           });
         });
     } else {
       // Handle the case where data.id is undefined, e.g., show an error or return early
       toast.error("ID de usuario no disponible");
       return;
     }
    // Lógica para eliminar la cuenta
  };
  return (
    <React.Fragment>
      <AlertComponent
        triggerText="Delete Account"
        title={
          "Cambiar estado del usuario  (" + data?.name.toLocaleUpperCase() + ")"
        }
        description={`¿Está seguro que desea ${
          data?.active ? "Desactivar" : "Activar"
        } a este usuario?`}
        cancelText="Cancelar"
        actionText="Aceptar"
        onAction={handleDelete}
        variant="default"
      >
        <Button variant="ghost" size="icon" className="size-8">
          {data?.active ? <Ban color="#c53030" /> : <Check color="#5dc530" />}
        </Button>
      </AlertComponent>
    </React.Fragment>
  );
};

export default ChangeStatus;
