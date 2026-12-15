import type { BankAccountType } from "@/entities/bank-account/types";
import type { Currency } from "@/entities/exchange/types";

/** An account of Kambista's, where the user transfers the money to exchange. */
export type KambistaAccount = {
  bankId: string;
  currency: Currency;
  type: BankAccountType;
  number: string;
  ruc: string;
  holder: string;
};
