import * as React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModalComponent } from "@/components/Modal";
import FormUser, { FormUserData, FormUserHandle } from "./Form";
import { toast } from "sonner";
import { useUserStore } from "@/app/store/settings/users/useDataStore";
type Props = {
  reload: () => void;
  data?: Partial<FormUserData>;
};

export default function CreateUsers({ reload }: Props) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const formRef = React.useRef<FormUserHandle>(null);
  const { createUser } = useUserStore();

  const handleFormSubmit = async (formData: FormUserData | object) => {
    const data = formData as FormUserData;
    const body = {
      ...data,
      identification: data.type && data.identification
        ? data.type.concat(data.identification)
        : data.identification ?? "",
    };
    
    createUser(body)
      .then((response) => {
        if (response) {
          reload();
          toast.success("Registro exitoso");
          setIsModalOpen(false);
        }
      })
      .catch((error) => {
        console.error('Error del backend:', error);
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
      <Button onClick={() => setIsModalOpen(true)} className="btn-primary">
        <Plus /> Crear usuario
      </Button>

      <ModalComponent
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Crear nuevo usuario"
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button className="btn-primary" onClick={handleSubmitClick} type="button">
              Guardar
            </Button>
          </>
        }
      >
        <FormUser onSubmit={handleFormSubmit} ref={formRef} />
      </ModalComponent>
    </div>
  );
}
