import * as yup from "yup";

// 2. Validation Schema
export const companySchema = yup.object({
  identification: yup.string().required("El RIF es requerido"),
  company_name: yup.string().required("El nombre de la compañía es requerido"),
  fiscal_address: yup.string().optional(),
  email: yup.string().email("Debe ser un correo válido").required("El correo de la compañía es requerido"),
  phone: yup.string().required("El teléfono de la compañía es requerido"),
  mobile: yup.string().required("El celular de la compañía es requerido"),
  parent_id: yup.string().optional(), // Campo opcional para sucursales
  bank_id: yup.string().optional(),
  account_number: yup.string().optional(),
  account_mobile: yup.string().optional(),
  branch: yup.object({
    name: yup.string().required("El nombre de la sucursal es requerido"),
    code: yup.string().required("El código de la sucursal es requerido"),
    email: yup.string().email("Debe ser un correo válido").required("El correo de la sucursal es requerido"),
    description: yup.string().required("La descripción de la sucursal es requerida"),
  }).optional(),
});

export const creationSchema = companySchema.test(
  "branch-required",
  "La información de la sucursal es requerida",
  function (value) {
    if (!value?.branch) {
      return this.createError({
        path: "branch.name",
        message: "El nombre de la sucursal es requerido",
      });
    }

    return true;
  },
);