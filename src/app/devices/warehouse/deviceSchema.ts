import * as yup from "yup";
export const deviceSchema = yup.object({
  device_id: yup.string().required("Este campo es requerido"),
  model_id: yup.string().required("Este campo es requerido"),
  mac_address: yup.string().required("Este campo es requerido"),
  serial_number: yup.string().required("Este campo es requerido"),
  price: yup.number().required("Este campo es requerido"),
  company_id: yup.string().required("Este campo es requerido"),
  branch_id: yup.string().required("Este campo es requerido"),
  bank_id: yup.string().required("Este campo es requerido"),
  enabled: yup.boolean().required("Este campo es requerido"),
});
