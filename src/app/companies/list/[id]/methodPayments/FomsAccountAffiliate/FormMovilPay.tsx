import * as React from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useBankStore } from '@/app/store/settings/banks/bankStore';
import { ControlledInput } from '@/components/forms/ControlledInput';
import { ControlledSelect } from '@/components/forms/ControlledSelect';
import { SelectItem } from '@/components/ui/select';

const schemaAccountAffiliateMovil = yup.object().shape({
  bank_id: yup.string().required('El banco es requerido'),
  code: yup.string().required('El código es requerido'),
  mobile: yup.string().required('El teléfono es requerido'),
});

interface PhoneCode {
  phone_code: string;
  iso3_code: string;
}

interface MovilPayFormData {
  bank_id: string;
  code: string;
  mobile: string;
}

interface Props {
  data?: { [key: string]: string | number };
  onSubmit: (data: MovilPayFormData) => void;
}

export const FormMovilPay = React.forwardRef<{
  submit: () => void;
}, Props>(({ onSubmit, data }, ref) => {
  const { control, handleSubmit, formState: { errors }, setValue } = useForm<MovilPayFormData>({
    resolver: yupResolver(schemaAccountAffiliateMovil),
    defaultValues: {
      bank_id: String(data?.bank_id || ''),
      code: '58',
      mobile: '',
    },
  });

  const { banks, fetchBanks, loading: loadingBanks } = useBankStore();

  React.useEffect(() => {
    fetchBanks({ page: 1 });
  }, [fetchBanks]);

  const codePhone: PhoneCode[] = [
    { phone_code: '58', iso3_code: 'VEN' },
    { phone_code: '1', iso3_code: 'USA' },
    { phone_code: '57', iso3_code: 'COL' },
  ];

  React.useImperativeHandle(ref, () => ({
    submit: handleSubmit(onSubmit),
  }));

  React.useEffect(() => {
    if (data) {
      setValue('bank_id', String(data.bank_id || ''));
      setValue('code', String(data.code || '58'));
      setValue('mobile', String(data.mobile || ''));
    }
  }, [data, setValue]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="gap-4 my-4 space-y-4">
      <ControlledSelect
        name="bank_id"
        control={control}
        label="Banco"
        placeholder="Selecciona un banco"
        errors={errors.bank_id}
      >
        {loadingBanks ? (
          <SelectItem value="loading" disabled>
            <span className="text-gray-500">Cargando bancos...</span>
          </SelectItem>
        ) : (
          (Array.isArray(banks) ? banks : []).map((bank) => (
            <SelectItem key={bank.id} value={String(bank.id)}>
              {bank.name}
            </SelectItem>
          ))
        )}
      </ControlledSelect>

      <div className="flex flex-col md:flex-row gap-2 items-start">
        <div className="w-full  md:w-1/3">
          <ControlledSelect
            name="code"
            control={control}
            label="Código"
            errors={errors.code}
          >
            {codePhone.map((item) => (
              <SelectItem key={item.phone_code} value={item.phone_code}>
                {`(+${item.phone_code})`}
              </SelectItem>
            ))}
          </ControlledSelect>
        </div>
        <div className="w-full md:w-2/3">
          <ControlledInput
            name="mobile"
            control={control}
            placeholder="4121234567"
            label="Teléfono"
            maxLength={10}
            errors={errors.mobile}
          />
        </div>
      </div>
    </form>
  );
});

FormMovilPay.displayName = "FormMovilPay";
