import { ModalComponent } from '@/app/components/Modal';
import { useServiceStore } from '@/app/store/settings/services/servicesStore';
import {  Plus } from 'lucide-react';
import React from 'react';
import { toast } from 'sonner';
import { FormUserHandle } from '../../users/components/Form';
import FormService from './formService';
import { Button } from '@/components/ui/button';
import { Services } from '../../interface/Service';
type Props = {
  data?: Services;
};
export const CreateServices = ({}:Props) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const formRef = React.useRef<FormUserHandle>(null);
  const { createService } = useServiceStore();
  const handleFormSubmit = async (formData: object) => {
    const body = {
     ...formData
    };
      createService(body)
        .then((response) => {
          if (response) {
            toast.success("Servicio creado con éxito");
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
        <Plus /> Crear Servicio
      </Button>
      <ModalComponent
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Crear datos del Servicio"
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
        <FormService onSubmit={handleFormSubmit} ref={formRef} />
      </ModalComponent>
    </div>
  );
};
