import * as yup from "yup";
export const serviceSchema = yup.object({
  name: yup.string().required("Este campo es requerido"),
  code: yup
    .string()
    .required("Este campo es requerido"),
  description: yup
    .string()
    .max(250, "Máximo permitido 250 caracteres"),
});

export const priceSchema = yup.object({
  price: yup.string().required("Este campo es requerido"),
});
