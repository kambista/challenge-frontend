import * as yup from "yup";

export const loginSchema = yup.object({
  email: yup.string().trim().required("Ingresa tu correo electrónico").email("Ingresa un correo electrónico válido"),
  password: yup.string().required("Ingresa tu contraseña"),
  remember: yup.boolean().required(),
});

export type LoginFormValues = yup.InferType<typeof loginSchema>;
