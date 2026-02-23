import * as yup from "yup";

export const contactSchema = yup.object().shape({
  nombre: yup.string().required("El nombre es obligatorio"),
  email: yup
    .string()
    .email("Email inválido")
    .required("El email es obligatorio"),
  libro: yup.string().required("Debes seleccionar un libro"),
  mensaje: yup
    .string()
    .min(10, "El mensaje debe tener al menos 10 caracteres")
    .optional(),
});

export type ContactFormData = yup.InferType<typeof contactSchema>;
