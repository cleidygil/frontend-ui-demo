import { useServiceStore } from "@/app/store/settings/services/servicesStore";
import * as React from "react";
import { toast } from "sonner";
import { AlertComponent } from "@/app/components/Alert";
import { Button } from "@/components/ui/button";
import { Ban, Check } from "lucide-react";
import { Services } from "../../interface/Service";
type Props = {
  data?: Services;
};

export const ChangeStatusServices = ({ data }: Props) => {
  const { updateService } = useServiceStore();
 const handleDelete = async () => {
    const body = {
      active: !data?.active,
    };
 if (data?.id) {
      updateService(body, data.id)
        .then((response) => {
          if (response) {
            toast.success("Servicio actualizado");
          }
        })
        .catch((error) => {
          toast.error("Ocurrio un error!", {
            description: error.message || "Comunicarse con el administrador",
          });
        });
    } else {
      // Handle the case where data.id is undefined, e.g., show an error or return early
      toast.error("ID de servicio no disponible");
      return;
    }    }
    // Lógica para eliminar la cuenta
  return (
     <React.Fragment>
          <AlertComponent
            triggerText="Delete Account"
            title={
              "Cambiar estado del servicio  (" + data?.name.toLocaleUpperCase() + ")"
            }
            description={`¿Está seguro que desea ${
              data?.active ? "Desactivar" : "Activar"
            }  este servicio?`}
            cancelText="Cancelar"
            actionText="Aceptar"
            onAction={handleDelete}
            variant="default"
            
          >
            <Button variant="outline" size="icon" className="size-8">
              {data?.active ? <Ban color="#c53030" /> : <Check color="#5dc530" />}
            </Button>
          </AlertComponent>
        </React.Fragment>
  );
};
