'use client'
import React, { useState, useRef } from 'react';
import { useDisclosure, Button, Spinner } from '@nextui-org/react';
import { useMutation, useQueryClient} from '@tanstack/react-query';
import { toast } from 'sonner';
import { useApiClient } from '@/app/service/api';
import { ModalComponent } from '@/components/Modal';
import { HiOutlineDevicePhoneMobile } from 'react-icons/hi2';
import { BiTransfer } from 'react-icons/bi';
import { SiZelle } from 'react-icons/si';
import { FormMovilPay } from './FomsAccountAffiliate/FormMovilPay';
import { FormTransference } from './FomsAccountAffiliate/FormTransference';
import { FormZelle } from './FomsAccountAffiliate/FormZelle';

interface AddAccountAffiliateProps {
  id: string;
  onAdd: () => void;
}

interface AccountFormData {
  bank_id: string;
  is_main?: boolean;
  mobile?: string;
  account_number?: string;
  email?: string;
}

interface CompanyPaymentMethodPayload {
  company_id: string;
  bank_id: string;
  is_main: boolean;
  payment_method_id: string;
  mobile?: string;
  account_number?: string;
  email?: string;
}

type TabId = 'pago-movil' | 'transferencia' | 'zelle';

const AddAccountAffiliate: React.FC<AddAccountAffiliateProps> = ({ id: companyId, onAdd }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const formRef = useRef<{ submit: () => void }>(null);
  const [activeTab, setActiveTab] = useState<TabId>('pago-movil');
  const apiClient = useApiClient();
  const queryClient = useQueryClient();

  const addAccountMutation = useMutation({
    mutationFn: (newAccount: CompanyPaymentMethodPayload) => apiClient('/api/companies/company-payment-methods', {
      method: 'POST', 
      body: JSON.stringify(newAccount)
    }),
    onSuccess: () => {
      toast.success('Cuenta afiliada agregada con éxito');
      onAdd();
      // Invalidar el cache para forzar la actualización de la lista
      queryClient.invalidateQueries({ queryKey: ['paymentMethods', companyId] });
      onClose();

    },
    onError: (error: unknown) => {
      const apiError = error as {
        response?: {
          data?: {
            errors?: Record<string, string[]>;
            message?: string;
          };
        };
        request?: unknown;
        message?: string;
      };

      // Log the entire error object to see its structure
      console.error("Full error object:", error);

      // Check if it's a server response error
      if (apiError.response) {
        const errors = apiError.response.data?.errors;
        let errorMessage = apiError.response.data?.message || 'Error al agregar la cuenta';
        if (errors) {
          const firstErrorKey = Object.keys(errors)[0];
          errorMessage = errors[firstErrorKey][0];
        }
        toast.error(errorMessage);
      } else if (apiError.request) {
        // The request was made but no response was received
        toast.error('No se pudo conectar con el servidor. Revisa tu conexión.');
      } else {
        // Something happened in setting up the request that triggered an Error
        toast.error(apiError.message || 'Ocurrió un error inesperado.');
      }
    },
  });

  const handleFormSubmit = (formData: AccountFormData) => {
    const payload: CompanyPaymentMethodPayload = {
      company_id: companyId,
      bank_id: formData.bank_id,
      is_main: formData.is_main ?? false, 
      payment_method_id: activeTab === 'pago-movil'
        ? '0197562d-61cf-72c2-914f-4ba953da00e7'
        : activeTab === 'transferencia'
          ? '0197562d-fed7-723e-81e1-b124966e750f'
          : '160bdbcd-a056-4e40-874d-7462359d6922',
    };

    if (activeTab === 'pago-movil') {
      payload.mobile = formData.mobile;
      // Para pago móvil, el número de teléfono se guarda en 'number' en CompanyBankAccount
      payload.account_number = formData.mobile;
    } else if (activeTab === 'transferencia') {
      payload.account_number = formData.account_number;
      // Para transferencia no necesitamos mobile ni email
    } else if (activeTab === 'zelle') {
      payload.email = formData.email;
      // Para zelle, el email se guarda en 'number' en CompanyBankAccount
      payload.account_number = formData.email;
    }
   addAccountMutation.mutate(payload);
  };

  const handleSaveClick = () => {
    formRef.current?.submit();
  };

  const tabs = [
    { id: 'pago-movil' as TabId, label: 'Pago móvil', icon: <HiOutlineDevicePhoneMobile className='mr-2 h-5 w-5' />, Content: FormMovilPay },
    { id: 'transferencia' as TabId, label: 'Transferencia', icon: <BiTransfer className='mr-2 h-5 w-5' />, Content: FormTransference },
    { id: 'zelle' as TabId, label: 'Zelle', icon: <SiZelle className='mr-2 h-5 w-5' />, Content: FormZelle },
  ];

  const ActiveForm = tabs.find((tab) => tab.id === activeTab)?.Content;

  return (
    <>
      <Button 
      onPress={onOpen} 
      className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg"
      >
        Afiliar método de pago
      </Button>
      <ModalComponent
        isOpen={isOpen}
        onClose={onClose}
        title="Afiliar método de pago"
        size="xl"
        footer={
          <div className="flex justify-end gap-2">
            <Button 
            variant="light" onPress={onClose}>
              Cancelar
            </Button> 
            <Button 
            className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg"
            onPress={handleSaveClick} 
            disabled={addAccountMutation.isPending}>
              {addAccountMutation.isPending ? <Spinner size='sm' /> : 'Guardar'}
            </Button>
          </div>  
        } 
      >
        <div className='flex flex-col justify-between'>
          <div className='grid md:flex w-full justify-around p-1 bg-default-100 rounded-lg'>
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                onPress={() => setActiveTab(tab.id)}
                className={`flex-1 mx-1 text-sm ${activeTab === tab.id ? 'bg-green-500 text-white shadow-md rounded-full' : 'bg-transparent text-foreground'}`}
                startContent={tab.icon}
              >
                {tab.label}
              </Button>
            ))}
          </div>
          <div className='flex items-center justify-center my-4 gap-2 text-lg font-medium border-y border-black/10 p-2'>
            {tabs.find((tab) => tab.id === activeTab)?.icon}
            <span>
              {tabs.find((tab) => tab.id === activeTab)?.label}
            </span>
          </div>
          <div className='mt-4'>
            {ActiveForm && <ActiveForm ref={formRef} onSubmit={handleFormSubmit} />}
          </div>
          
        </div>
      </ModalComponent>
    </>
  );
};

export default AddAccountAffiliate;