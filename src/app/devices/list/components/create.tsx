import React from "react";
import { Devices } from "@/app/devices/interfaces/devices";
import { FormUserHandle } from "@/app/settings/users/components/Form";
import { useDevicesStore } from "@/app/store/devices/devicesStore";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ModalComponent } from "@/components/Modal";
import FormDevices from "@/app/devices/warehouse/FormDevices";
import { Button as NextUIButton } from "@nextui-org/react";

type Props = {
  data?: Devices;
  reload?: () => void;
};

const CreateDevice = ({ data, reload }: Props) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const formRef = React.useRef<FormUserHandle>(null);
  const { createDevice } = useDevicesStore();
  const handleFormSubmit = async (formData: object) => {
    const body = {
      ...formData,
    };
    createDevice(body)
      .then((response) => {
        if (response) {
          toast.success("Dispositivo creado");
          reload?.();
          setIsModalOpen(false);
        } else {
          toast.error("No se pudo crear el dispositivo.");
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
      <NextUIButton
        color="primary"
        className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg"
        onPress={() => setIsModalOpen(true)}
      >
        Agregar dispositivo
      </NextUIButton>
      <ModalComponent
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Crear nuevo dispositivo"
        size="lg"
        footer={
          <>
            <Button
              className="btn-secondary"
              variant="outline"
              onClick={() => setIsModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              className="btn-primary"
              onClick={handleSubmitClick}
              type="button"
            >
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

export default CreateDevice;
