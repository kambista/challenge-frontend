import * as yup from "yup";

import { userValidation } from "@/entities/user/validation";

export const loginSchema = yup.object({
  email: userValidation.email,
  password: yup.string().required("Ingresa tu contraseña"),
  remember: yup.boolean().required(),
});

export type LoginFormValues = yup.InferType<typeof loginSchema>;
