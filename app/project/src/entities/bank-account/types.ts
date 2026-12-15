import type { Currency } from "@/entities/exchange/types";

export type BankAccountType = "savings" | "checking";

export type BankAccount = {
  id: string;
  bankId: string;
  type: BankAccountType;
  currency: Currency;
  number: string;
  alias: string;
};
