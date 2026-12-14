import * as yup from "yup";

export const branchSchema = yup.object().shape({
  name: yup
    .string()
    .required("El nombre de la sucursal es obligatorio")
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  
  code: yup
    .string()
    .required("El código de la sucursal es obligatorio")
    .min(2, "El código debe tener al menos 2 caracteres")
    .max(20, "El código no puede exceder 20 caracteres")
    .matches(/^[A-Za-z0-9-_]+$/, "El código solo puede contener letras, números, guiones y guiones bajos"),
  
  email: yup
    .string()
    .required("El correo electrónico es obligatorio")
    .email("Debe ser un correo electrónico válido"),
  
  description: yup
    .string()
    .required("La descripción es obligatoria")
    .min(2, "La descripción debe tener al menos 2 caracteres")
    .max(500, "La descripción no puede exceder 500 caracteres"),
  
  company_id: yup
    .string()
    .optional(), // Opcional porque se obtiene del usuario logueado
});
