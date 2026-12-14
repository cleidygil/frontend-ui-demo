import * as React from "react";
import { PencilIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModalComponent } from "@/components/Modal";
import FormUser, { FormUserData, FormUserHandle } from "./Form";
import { toast } from "sonner";
import { UsersAll } from "../../interface/Users";
import { useUserStore } from "@/app/store/settings/users/useDataStore";
type Props = {
  reload: () => void;
  data?: UsersAll;
};

export default function EditUser({ data }: Props) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const formRef = React.useRef<FormUserHandle>(null);
  const { updateUser } = useUserStore();
  const handleFormSubmit = async (formData: FormUserData) => {
    const body = {
      identification: (formData.type ?? "").concat(
        formData.identification ?? ""
      ),
      name: formData.name ?? "",
      email: formData.email ?? "",
      parent_id: formData.parent_id ?? "",
      company_id: formData.company_id ?? "",
      password: formData.password ?? "",
      password_confirmation: formData.password_confirmation ?? "",
    };
    if (data?.id) {
      updateUser(body, data.id)
        .then((response) => {
          if (response) {
            toast.success("Usuario actualizado");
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
      toast.error("ID de usuario no disponible");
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
        title="Editar datos del Usuario"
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
        <FormUser onSubmit={handleFormSubmit} ref={formRef} data={data} />
      </ModalComponent>
    </div>
  );
}
