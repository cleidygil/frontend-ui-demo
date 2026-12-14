import React from "react";
import { Devices } from "@/app/devices/interfaces/devices";
import { FormUserHandle } from "@/app/settings/users/components/Form";
import { useDevicesStore } from "@/app/store/devices/devicesStore";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PencilIcon } from "lucide-react";
import { ModalComponent } from "@/components/Modal";
import FormDevices from "@/app/devices/warehouse/FormDevices";

type Props = {
  data?: Devices;
};

const EditDevice = ({ data }: Props) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const formRef = React.useRef<FormUserHandle>(null);
  const { updateDevice } = useDevicesStore();
  const handleFormSubmit = async (formData: object) => {
    const body = {
      ...formData,
    };
    updateDevice(body, data?.id || "")
      .then((response) => {
        if (response) {
          toast.success("Dispositivo actualizado");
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
        title="Editar datos de dispositivo"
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
        <FormDevices onSubmit={handleFormSubmit} ref={formRef} data={data} />
      </ModalComponent>
    </div>
  );
};

export default EditDevice;
