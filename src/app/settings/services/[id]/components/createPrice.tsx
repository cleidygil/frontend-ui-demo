import { ModalComponent } from "@/components/Modal";
import { useServiceStore } from "@/app/store/settings/services/servicesStore";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import React from "react";
import { toast } from "sonner";
import FormPrice from "./FormPrice";
import {  Services } from "@/app/settings/interface/Service";
import { FormUserHandle } from "@/app/settings/users/components/Form";
type Props = {
  data: Services;
};
export const CreatePrice = ({ data }: Props) => {
  const [isModalOpen, setIsModalOpen] = React.useState<boolean>(false);
  const formRef = React.useRef<FormUserHandle>(null);
  const { createPrice } = useServiceStore();
  const handleFormSubmit = async (formData: object) => {
    const body = {
      ...formData,
    };
    createPrice(body, data?.id)
      .then((response) => {
        if (response) {
          toast.success("Precio actualizado");
          setIsModalOpen(false);
        }
      })
      .catch((error) => {
        toast.error("Ocurrio un error!", {
          description: error.message || "Comunicarse con el administrador",
        });
      });
  };
  const handleSubmitClick = () => {
    if (formRef.current) {
      formRef.current.submit();
    }
  };
  return (
    <div>
      <Button  onClick={() => setIsModalOpen(true)} className="btn-primary cursor-pointer" >
        <Plus /> Crear Precio
      </Button>
      <ModalComponent
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Crear Precio del Servicio"
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSubmitClick} type="button">
              Guardar
            </Button>
          </>
        }
      >
        <FormPrice onSubmit={handleFormSubmit} ref={formRef} />
      </ModalComponent>
    </div>
  );
};
