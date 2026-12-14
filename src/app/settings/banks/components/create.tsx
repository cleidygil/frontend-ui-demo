import { ModalComponent } from '@/components/Modal';
import {  Plus } from 'lucide-react';
import React from 'react';
import { toast } from 'sonner';
import { FormUserHandle } from '../../users/components/Form';
import { Button } from '@/components/ui/button';
import { Services } from '../../interface/Service';
import { useBankStore } from '@/app/store/settings/banks/bankStore';
import FormBank from './FormBanks';
type Props = {
  reload: () => void;
  data?: Services;
};
export const CreateBanks= ({reload}:Props) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const formRef = React.useRef<FormUserHandle>(null);
  const { createBanks } = useBankStore();
  const handleFormSubmit = async (formData: object) => {
    const body = {
     ...formData
    };
      createBanks(body)
        .then((response) => {
          if (response) {
            reload()
            toast.success("Banco creado");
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
     <Button onClick={() => setIsModalOpen(true)} className="btn-primary">
        <Plus /> Agregar Banco
      </Button>
      <ModalComponent
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Agregar Banco"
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
        <FormBank onSubmit={handleFormSubmit} ref={formRef} />
      </ModalComponent>
    </div>
  );
};

