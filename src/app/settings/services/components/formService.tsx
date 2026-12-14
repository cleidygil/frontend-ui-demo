import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { serviceSchema } from "./seviceSchema";
import { ControlledInput } from "@/app/components/forms/ControlledInput";
import { ControlledTextarea } from "@/app/components/forms/ControlledTextarea";

type FormServiceData = {
  name: string;
  description: string;
  code: string;
};
type FormServiceHandle = {
  submit: () => void;
};
type Props = {
  data?: Partial<FormServiceData>;
  onSubmit: (data: FormServiceData | object) => void;
};

const FormService = React.forwardRef<FormServiceHandle, Props>(
  ({ data, onSubmit }, ref) => {
    const {
      control,
      handleSubmit,
      formState: { errors },
      setValue,
    } = useForm({
      resolver: yupResolver(serviceSchema),
      defaultValues: {
        name: "",
        code: "",
        description: "",
      },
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
        setValue("description", data?.description || "");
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
          <ControlledTextarea
          errors={errors.description}
          name="description"
          control={control}
          label="Descripción"
          placeholder="Agregar una breve descripción"
          />
        </form>
      </div>
    );
  }
);

FormService.displayName = "FormService";

export default FormService;
