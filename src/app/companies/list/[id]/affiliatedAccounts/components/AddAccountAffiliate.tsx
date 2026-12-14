'use client'
import React, { useEffect } from 'react';
import { useDisclosure, Button, Spinner } from '@nextui-org/react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Resolver, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useParams } from 'next/navigation';
import { useApiClient } from '@/app/service/api';
import { ModalComponent } from '@/components/Modal';
import { HiOutlineBuildingLibrary } from 'react-icons/hi2';
import { useBankStore } from '@/app/store/settings/banks/bankStore';
import { useAuthStore } from '@/app/store/authStore';
import { ControlledInput } from "@/components/forms/ControlledInput";
import { ControlledSelect } from "@/components/forms/ControlledSelect";
import { ControlledSwitch } from "@/components/forms/ControlledSwitch";
import { SelectItem } from "@/components/ui/select";
import {
  accountAffiliateSchema,
  AccountAffiliateFormData,
  AccountAffiliateFormInput,
} from './accountAffiliateSchema';

interface AddAccountAffiliateProps {
  onAdd: () => void;
}

const AddAccountAffiliate: React.FC<AddAccountAffiliateProps> = ({ onAdd }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const apiClient = useApiClient();
  const queryClient = useQueryClient();
  const { banks, fetchBanksList } = useBankStore();
  const { user } = useAuthStore();
  const { id: urlCompanyId } = useParams();

  // Lógica para determinar el company_id:
  // - Si es super-admin: usa el company_id de la URL (puede gestionar cualquier compañía)
  // - Si no es super-admin: usa su propio company_id
  const isSuperAdmin = user?.roles?.includes('super-admin') || user?.is_admin;
  const companyId = isSuperAdmin ? urlCompanyId as string : user?.company_id;

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AccountAffiliateFormInput, unknown, AccountAffiliateFormData>({
    resolver: yupResolver(accountAffiliateSchema) as Resolver<AccountAffiliateFormInput, unknown, AccountAffiliateFormData>,
    defaultValues: {
      bank_id: '',
      number: '',
      mobile: '',
      email: '',
      is_main: false,
      is_active: true,
    },
  });

  useEffect(() => {
    if (banks.length === 0) {
      fetchBanksList();
    }
  }, [banks.length, fetchBanksList]);

  const addAccountMutation = useMutation({
    mutationFn: (newAccount: unknown) => apiClient('/api/companies/bank-accounts', {
      method: 'POST', 
      body: JSON.stringify(newAccount)
    }),
    onSuccess: () => {
      toast.success('Cuenta bancaria agregada con éxito');
      
      // Limpiar completamente el cache de AccountPayments
      queryClient.removeQueries({ 
        queryKey: ['AccountPayments'],
        exact: false 
      });
      
      // Forzar refetch del componente padre
      onAdd();
      
      handleClose();
    },
    onError: (error: unknown) => {
      console.error("Error al agregar cuenta:", error);
      if (typeof error === "object" && error !== null && "response" in error) {
        const response = (error as { response?: { data?: { errors?: Record<string, string[]>; message?: string } } }).response;
        const errors = response?.data?.errors;
        let errorMessage = response?.data?.message || 'Error al agregar la cuenta';
        if (errors) {
          const firstErrorKey = Object.keys(errors)[0];
          errorMessage = errors[firstErrorKey]?.[0] || errorMessage;
        }
        toast.error(errorMessage);
      } else if (typeof error === "object" && error !== null && "request" in error) {
        toast.error('No se pudo conectar con el servidor. Revisa tu conexión.');
      } else {
        toast.error(error instanceof Error ? error.message : 'Ocurrió un error inesperado.');
      }
    },
  });

  const onSubmit = (data: AccountAffiliateFormData) => {
    if (!companyId) {
      toast.error('No se pudo identificar la compañía');
      return;
    }

    const payload = {
      company_id: companyId,
      bank_id: data.bank_id,
      number: data.number || null,
      mobile: data.mobile || null,
      email: data.email || null,
      is_main: data.is_main,
      is_active: data.is_active,
    };

    console.log('Enviando payload:', payload);
    addAccountMutation.mutate(payload);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  // Validar que tengamos un company_id válido
  if (!companyId) {
    return (
      <Button 
        disabled
        className="bg-gray-400 text-white rounded-full shadow-lg cursor-not-allowed"
        startContent={<HiOutlineBuildingLibrary className="w-4 h-4" />}
      >
        {isSuperAdmin ? 'Compañía no válida' : 'Usuario sin compañía asignada'}
      </Button>
    );
  }

  return (
    <>
      <Button 
        onPress={onOpen} 
        className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg"
        startContent={<HiOutlineBuildingLibrary className="w-4 h-4" />}
      >
        Agregar cuenta bancaria
      </Button>
      
      <ModalComponent
        isOpen={isOpen}
        onClose={handleClose}
        title={`Agregar cuenta bancaria${isSuperAdmin ? ' (Super Admin)' : ''}`}
        size="md"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="light" onPress={handleClose}>
              Cancelar
            </Button> 
            <Button 
              className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg"
              onPress={() => handleSubmit(onSubmit)()}
              disabled={addAccountMutation.isPending}
            >
              {addAccountMutation.isPending ? <Spinner size='sm' /> : 'Guardar'}
            </Button>
          </div>  
        } 
      >
        <form onSubmit={handleSubmit(onSubmit)} className="grid space-y-4">
          {isSuperAdmin && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-blue-700">
                <strong>Modo Super Admin:</strong> Agregando cuenta para la compañía seleccionada
              </p>
            </div>
          )}
          
          <div>
            <ControlledSelect
              control={control}
              name="bank_id"
              label="Banco"
              placeholder="Selecciona un banco"
              errors={errors.bank_id}
            >
              {banks.map((bank) => (
                <SelectItem key={bank.id} value={bank.id}>
                  {bank.name}
                </SelectItem>
              ))}
            </ControlledSelect>
          </div>

          <div>
            <ControlledInput
              errors={errors.number}
              name="number"
              control={control}
              maxLength={20}
              label="Número de cuenta (opcional)"
              placeholder="Ingresa el número de cuenta"
            />
          </div>

          <div>
            <ControlledInput
              errors={errors.mobile}
              name="mobile"
              control={control}
              label="Teléfono móvil (opcional)"
              placeholder="Ej: 04121234567"
            />
          </div>

          <div>
            <ControlledInput
              errors={errors.email}
              name="email"
              control={control}
              label="Email (opcional)"
              placeholder="Ej: cuenta@email.com"
              type="email"
            />
          </div>

          <div className="flex flex-col gap-4">
            <ControlledSwitch
              control={control}
              name="is_main"
              label="Cuenta principal"
            />

            <ControlledSwitch
              control={control}
              name="is_active"
              label="Cuenta activa"
            />
          </div>
        </form>
      </ModalComponent>
    </>
  );
};

export default AddAccountAffiliate;
