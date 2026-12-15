import * as yup from "yup";

import { BANK_ACCOUNT_TYPES } from "@/entities/bank-account/constants";
import { bankAccountValidation } from "@/entities/bank-account/validation";
import type { Currency } from "@/entities/exchange/types";

const CURRENCIES = ["PEN", "USD"] as const satisfies readonly Currency[];

export const addBankAccountSchema = yup.object({
  type: yup.string().oneOf(BANK_ACCOUNT_TYPES).required("Selecciona el tipo de cuenta"),
  bankId: yup.string().required("Selecciona la entidad financiera"),
  currency: yup.string().oneOf(CURRENCIES).required(),
  number: bankAccountValidation.accountNumber,
  alias: yup.string().trim().required("Ponle un nombre a tu cuenta"),
  isOwnAccount: yup.boolean().required().oneOf([true], "Solo puedes registrar cuentas a tu nombre"),
});

export type AddBankAccountFormValues = yup.InferType<typeof addBankAccountSchema>;
