import * as yup from "yup";
export const bankSchema = yup.object({
  name: yup.string().required("Este campo es requerido"),
  code: yup.string().required("Este campo es requerido"),
  acronym: yup.string().required("Este campo es requerido"),
  associated: yup.string().required("Este campo es requerido"),
  available: yup.string().required("Este campo es requerido"),
});
