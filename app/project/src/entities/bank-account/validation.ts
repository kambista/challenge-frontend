import * as yup from "yup";

import { bankAccountRules } from "@/entities/bank-account/rules";

export const bankAccountValidation = {
  accountNumber: yup
    .string()
    .trim()
    .required("Ingresa tu número de cuenta")
    .test("account-number", "Usa solo dígitos", bankAccountRules.isValidAccountNumber),
};
