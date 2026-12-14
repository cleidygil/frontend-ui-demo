import * as React from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useBankStore } from '@/app/store/settings/banks/bankStore';
import { ControlledInput } from '@/components/forms/ControlledInput';
import { ControlledSelect } from '@/components/forms/ControlledSelect';
import { SelectItem } from '@/components/ui/select';

const schemaAccountAffiliateTransf = yup.object().shape({
  bank_id: yup.string().required('El banco es requerido'),
  account_number: yup.string().required('El número de cuenta es requerido').matches(/^[0-9]{20}$/, 'Debe ser un número de cuenta de 20 dígitos'),
});

interface TransferenceFormData {
  bank_id: string;
  account_number: string;
}

interface Props {
  data?: { [key: string]: string | number };
  onSubmit: (data: TransferenceFormData) => void;
}

export const FormTransference = React.forwardRef<{
  submit: () => void;
}, Props>(({ onSubmit, data }, ref) => {
  const { control, handleSubmit, formState: { errors }, setValue } = useForm<TransferenceFormData>({
    resolver: yupResolver(schemaAccountAffiliateTransf),
    defaultValues: {
      bank_id: String(data?.bank_id || ''),
      account_number: String(data?.account_number || ''),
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
      setValue('account_number', String(data.account_number || ''));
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
        name="account_number"
        control={control}
        label="Número de cuenta"
        placeholder="01020102030405060708"
        maxLength={20}
        errors={errors.account_number}
      />
    </form>
  );
});

FormTransference.displayName = "FormTransference";
