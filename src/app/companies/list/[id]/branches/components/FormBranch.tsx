import React, { useEffect } from "react";
import { branchSchema } from "./branchSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { BranchFormData } from "@/app/store/branches/branchesStore";
import { ControlledInput } from "@/components/forms/ControlledInput";

export type FormBranchHandle = {
  submit: () => void;
};

type Props = {
  data?: Partial<BranchFormData>;
  companyId?: string;
  onSubmit: (data: BranchFormData) => void;
};

const FormBranch = React.forwardRef<FormBranchHandle, Props>(
  ({ data, companyId, onSubmit }, ref) => {
    type FormValues = {
      name: string;
      code: string;
      email: string;
      description: string;
      company_id?: string;
    };
    const {
      control,
      handleSubmit,
      formState: { errors },
      setValue,
    } = useForm<FormValues, unknown, BranchFormData>({
      resolver: yupResolver(branchSchema),
      defaultValues: {
        name: "",
        code: "",
        email: "",
        description: "",
        company_id: companyId,
      },
    });
    const submit = (formData: BranchFormData) =>
      onSubmit({ ...formData, company_id: formData.company_id || companyId });

    // Exponer la función de submit al componente padre
    React.useImperativeHandle(ref, () => ({
      submit: () => {
        handleSubmit(submit, (errors) => {
          console.log("Errores de validación:", errors);
        })();
      },
    }));

    useEffect(() => {
      if (data) {
        setValue("name", data.name || "");
        setValue("code", data.code || "");
        setValue("email", data.email || "");
        setValue("description", data.description || "");
        setValue("company_id", data.company_id || companyId);
      }
    }, [data, companyId, setValue]);

    return (
      <form onSubmit={handleSubmit(submit)} className="grid space-y-4">
        <div>
          <ControlledInput
            errors={errors.name}
            name="name"
            control={control}
            label="Nombre de la Sucursal"
            placeholder="Introduce el nombre de la sucursal"
          />
        </div>

        <div>
          <ControlledInput
            errors={errors.code}
            name="code"
            control={control}
            label="Código de la Sucursal"
            placeholder="Introduce el código de la sucursal"
          />
        </div>

        <div>
          <ControlledInput
            errors={errors.email}
            name="email"
            control={control}
            label="Correo Electrónico"
            placeholder="Introduce el correo electrónico"
            type="email"
          />
        </div>

        <div>
          <ControlledInput
            errors={errors.description}
            name="description"
            control={control}
            label="Descripción"
            placeholder="Introduce una descripción de la sucursal"
          />
        </div>
      </form>
    );
  }
);

FormBranch.displayName = "FormBranch";

export default FormBranch;
