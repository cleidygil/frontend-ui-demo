"use client";
import React from "react";
import { FormUserHandle } from "@/app/settings/users/components/Form";
import { useWarehouseStore } from "@/app/store/devices/warehouse/warehouseStore";
import { Button as NextUIButton } from "@nextui-org/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import FormDevices from "../FormDevices";
import { ModalComponent } from "@/components/Modal";

const CreateProduct = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const formRef = React.useRef<FormUserHandle>(null);
  const { createWarehouse } = useWarehouseStore();
  const router = useRouter();
  const handleFormSubmit = async (formData: object) => {
    const body = {
      ...formData,
    };
    createWarehouse(body)
      .then((response) => {
        if (response) {
          toast.success("Dispositivo creado");
          router.replace("/devices/warehouse");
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
        Agregar producto
      </NextUIButton>

      <ModalComponent
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Agregar producto"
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
        <FormDevices onSubmit={handleFormSubmit} ref={formRef} />
      </ModalComponent>
    </div>
  );
};

export default CreateProduct;
