import * as React from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useBankStore } from '@/app/store/settings/banks/bankStore';
import { ControlledInput } from '@/components/forms/ControlledInput';
import { ControlledSelect } from '@/components/forms/ControlledSelect';
import { SelectItem } from '@/components/ui/select';

// Esquema actualizado: sin 'name', con 'bank_id'
const schemaAccountAffiliateZelle = yup.object().shape({
  bank_id: yup.string().required('El banco es requerido'),
  email: yup.string().email('Debe ser un email válido').required('El email es requerido'),
});

interface ZelleFormData {
  bank_id: string;
  email: string;
}

interface Props {
  data?: { [key: string]: string | number };
  onSubmit: (data: ZelleFormData) => void;
}

export const FormZelle = React.forwardRef<{
  submit: () => void;
}, Props>(({ onSubmit, data }, ref) => {
  const { control, handleSubmit, formState: { errors }, setValue } = useForm<ZelleFormData>({
    resolver: yupResolver(schemaAccountAffiliateZelle),
    defaultValues: {
      bank_id: String(data?.bank_id || ''),
      email: String(data?.email || ''),
    },
  });

  const { banks, fetchBanks } = useBankStore();

  React.useEffect(() => {
    fetchBanks({ page: 1, per_page: 100 });
  }, [fetchBanks]);

  React.useImperativeHandle(ref, () => ({
    submit: handleSubmit(onSubmit),
  }));

  React.useEffect(() => {
    if (data) {
      setValue('bank_id', String(data.bank_id || ''));
      setValue('email', String(data.email || ''));
    }
  }, [data, setValue]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col my-4 space-y-4">
      <ControlledSelect
        name="bank_id"
        control={control}
        label="Banco"
        placeholder="Selecciona un banco"
        errors={errors.bank_id}
      >
        {/* TODO: Add loading state from loadingBanks */}
        {banks.map((bank) => (
          <SelectItem key={bank.id} value={String(bank.id)}>
            {bank.name}
          </SelectItem>
        ))}
      </ControlledSelect>

      <ControlledInput
        name="email"
        control={control}
        label="Email de Zelle"
        placeholder="correo@ejemplo.com"
        type="email"
        errors={errors.email}
      />
    </form>
  );
});

FormZelle.displayName = "FormZelle";
