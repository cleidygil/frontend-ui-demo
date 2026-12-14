import { ControlledInput } from "@/components/forms/ControlledInput";
import { yupResolver } from "@hookform/resolvers/yup";
import React from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { priceSchema } from "../../components/seviceSchema";
import { Prices } from "@/app/settings/interface/Service";

type FormPriceData = {
  price: string;
};
type FormPriceHandle = {
  submit: () => void;
};
type Props = {
  data?: Partial<Prices | FormPriceData>;
  onSubmit: (data: FormPriceData | object) => void;
};

const FormPrice = React.forwardRef<FormPriceHandle, Props>(
  ({ data, onSubmit }, ref) => {
    const {
      control,
      handleSubmit,
      formState: { errors },
      setValue,
    } = useForm({
      resolver: yupResolver(priceSchema),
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
        setValue("price", data?.price || "");
      
      }
    }, [data, setValue]);
    return (
      <div>
        <form onSubmit={handleSubmit(onSubmit)} className="grid space-y-3">
          <ControlledInput
            errors={errors.price}
            name="price"
            control={control}
            label="Precio"
            placeholder="Introduce el precio"
          />
        
        </form>
      </div>
    );
  }
);

FormPrice.displayName = "FormPrice";

export default FormPrice;
