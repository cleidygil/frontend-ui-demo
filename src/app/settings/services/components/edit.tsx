import * as React from "react";
import { Services } from "../../interface/Service";
import { FormUserHandle } from "../../users/components/Form";
import { useServiceStore } from "@/app/store/settings/services/servicesStore";
import { toast } from "sonner";
import { ModalComponent } from "@/app/components/Modal";
import { PencilIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import FormService from "./formService";
type Props = {
  data?: Services;
};
export const EditServices = ({  data }: Props) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const formRef = React.useRef<FormUserHandle>(null);
  const { updateService } = useServiceStore();
  const handleFormSubmit = async (formData: object) => {
    const body = {
     ...formData
    };
    if (data?.id) {
      updateService(body, data.id)
        .then((response) => {
          if (response) {
            toast.success("Servicio actualizado");
            setIsModalOpen(false);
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
    }
  };
  const handleSubmitClick = () => {
    if (formRef.current) {
      formRef.current.submit();
    }
  };
  return (
    <div>
      <Button
        variant="outline"
        size="icon"
        className="size-8"
        onClick={() => setIsModalOpen(true)}
      >
        <PencilIcon className="w-4 h-4" />
      </Button>

      <ModalComponent
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Editar datos del Servicio"
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSubmitClick} type="button" className="bg-green-500 hover:bg-green-600">
              Guardar
            </Button>
          </>
        }
      >
        <FormService onSubmit={handleFormSubmit} ref={formRef} data={data} />
      </ModalComponent>
    </div>
  );
};
