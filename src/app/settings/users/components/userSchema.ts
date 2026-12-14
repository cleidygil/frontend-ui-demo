import * as yup from "yup";
export const userSchema = yup.object({
  identification: yup
    .string()
    .max(10, "Hasta 10 caracteres")
    .matches(/^[0-9]*$/, "Soló números")
    .required("Este campo es requerido"),
  type: yup.string().required("Este campo es requerido"),
  name: yup.string().required("Este campo es requerido"),
  email: yup
    .string()
    .email("Ingresa un email válido")
    .required("El email es requerido"),
  password: yup
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres"),
  password_confirmation: yup
    .string()
    .oneOf([yup.ref("password"), ""], "Las contraseñas deben coincidir"),
  // parent_id: yup.string().required("Este campo es requerido"),
  parent_id: yup.string(),
  company_id: yup.string().required("Este campo es requerido"),
  roles: yup.string(),
});
