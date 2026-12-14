import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { ControlledInput } from "@/components/forms/ControlledInput";
import { bankSchema } from "./bankSchema";
import { ControlledSwitch } from "@/components/forms/ControlledSwitch";
import { Banks } from "../../interface/Banks";

type FormBankData = {
  name: string;
  acronym: string;
  code: string;
  available: string | boolean;
  associated: string | boolean;
};
type FormBankHandle = {
  submit: () => void;
};
type Props = {
  data?: Partial<Banks | FormBankData>;
  onSubmit: (data: FormBankData | object) => void;
};

const FormBank = React.forwardRef<FormBankHandle, Props>(
  ({ data, onSubmit }, ref) => {
    const {
      control,
      handleSubmit,
      formState: { errors },
      setValue,
    } = useForm({
      resolver: yupResolver(bankSchema),
    });
    // Exponer la función de submit al componente padre
    React.useImperativeHandle(ref, () => ({
      submit: () => {
        handleSubmit(onSubmit, (errors) => {
          console.log("Errores de :", errors);
        })();
      },
    }));
    useEffect(() => {
      if (data) {
        setValue("name", data?.name || "");
        setValue("code", data?.code || "");
        setValue("acronym", data?.acronym || "");
        setValue("associated", data?.associated?.toString() || "");
        setValue("available", data?.available?.toString() || "");
      }
    }, [data, setValue]);
    return (
      <div>
        <form onSubmit={handleSubmit(onSubmit)} className="grid space-y-3">
          <ControlledInput
            errors={errors.name}
            name="name"
            control={control}
            label="Nombre"
            placeholder="Introduce el nombre"
          />
          <ControlledInput
            errors={errors.code}
            name="code"
            control={control}
            label="Código"
            placeholder="Introduce el Código"
          />
          <ControlledInput
            errors={errors.acronym}
            name="acronym"
            control={control}
            label="Acrónimo"
            placeholder="Introduce el Acrónimo"
          />
          <ControlledSwitch
            control={control}
            name="associated"
            label="Asociar"
            aria-placeholder="Asociar"
          />
          <ControlledSwitch
            control={control}
            name="available"
            label="Disponible"
            aria-placeholder="Disponible"
          />
        </form>
      </div>
    );
  }
);

FormBank.displayName = "FormBank";

export default FormBank;
