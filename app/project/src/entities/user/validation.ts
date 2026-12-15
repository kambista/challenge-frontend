import * as yup from "yup";

import { userRules } from "@/entities/user/rules";
import { parseDate } from "@/shared/utils/date";

export const userValidation = {
  email: yup.string().trim().required("Ingresa tu correo electrónico").email("Ingresa un correo electrónico válido"),
  fullName: yup
    .string()
    .trim()
    .required("Ingresa tus nombres y apellidos")
    .test("full-name", "Usa solo letras y espacios", userRules.isValidFullName),
  phone: yup
    .string()
    .required("Ingresa tu celular")
    .test("phone", "El celular debe tener 9 dígitos", userRules.isValidPhone),
  birthDate: yup
    .string()
    .required("Ingresa tu fecha de nacimiento")
    .test("date", "Ingresa una fecha válida", (value) => parseDate(value) !== null)
    .test("adult", "Debes ser mayor de edad", (value) => {
      const date = parseDate(value);
      return date === null || userRules.isAdult(date);
    }),
};
