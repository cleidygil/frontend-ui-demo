// @flow 
import * as React from 'react';
import { Banks } from '../../interface/Banks';
import { FormUserHandle } from '../../users/components/Form';
import { useBankStore } from '@/app/store/settings/banks/bankStore';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { PencilIcon } from 'lucide-react';
import { ModalComponent } from '@/components/Modal';
import FormBank from './FormBanks';
type Props = {
  data?: Banks;
};
export const EditBank = ({ data}: Props) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const formRef = React.useRef<FormUserHandle>(null);
  const { updateBanks } = useBankStore();
  const handleFormSubmit = async (formData: object) => {
    const body = {
     ...formData
    };
    if (data?.id) {
      updateBanks(body, data.id)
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
        title="Editar datos del Banco"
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
        <FormBank onSubmit={handleFormSubmit} ref={formRef} data={data} />
      </ModalComponent>
    </div>
  );
};