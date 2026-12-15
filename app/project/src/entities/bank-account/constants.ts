import type { BankAccountType } from "@/entities/bank-account/types";

export const BANK_ACCOUNT_TYPES = ["savings", "checking"] as const satisfies readonly BankAccountType[];

export const BANK_ACCOUNT_TYPE_NAMES: Record<BankAccountType, string> = {
  savings: "Ahorros",
  checking: "Corriente",
};
