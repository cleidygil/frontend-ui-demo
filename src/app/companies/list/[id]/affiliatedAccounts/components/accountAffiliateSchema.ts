import * as yup from 'yup';

export const accountAffiliateSchema = yup.object().shape({
  bank_id: yup
    .string()
    .required('Selecciona un banco'),
  number: yup
    .string()
    .nullable()
    .optional()
    .test('min-length', 'El número de cuenta debe tener al menos 20 dígitos', function(value) {
    // Si tiene contenido, debe tener al menos 20 caracteres
    if (!value || value.length === 0) return true;
    return value.length >= 20;
  }),
  mobile: yup
    .string()
    .nullable()
    .optional()
    .test('mobile-format', 'El formato debe ser 04XXXXXXXXX', function(value) {
      if (!value || value.length === 0) return true; // Si está vacío, es válido
      return /^04\d{9}$/.test(value); // Si tiene contenido, debe cumplir el formato
    }),
  email: yup
    .string()
    .nullable()
    .optional()
    .test('email-format', 'Ingresa un email válido', function(value) {
      if (!value || value.length === 0) return true; // Si está vacío, es válido
      return yup.string().email().isValidSync(value); // Si tiene contenido, debe ser email válido
    }),
  is_main: yup
    .boolean()
    .default(false),
  is_active: yup
    .boolean()
    .default(true),
});

export interface AccountAffiliateFormData {
  bank_id: string;
  number?: string | null;
  mobile?: string | null;
  email?: string | null;
  is_main: boolean;
  is_active: boolean;
}

export interface AccountAffiliateFormInput {
  bank_id: string;
  number: string | null | undefined;
  mobile: string | null | undefined;
  email: string | null | undefined;
  is_main: boolean;
  is_active: boolean;
}
