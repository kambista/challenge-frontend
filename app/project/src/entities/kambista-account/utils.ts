import type { Currency } from "@/entities/exchange/types";
import { FALLBACK_KAMBISTA_BANK_ID, KAMBISTA_ACCOUNTS } from "@/entities/kambista-account/mocks";
import type { KambistaAccount } from "@/entities/kambista-account/types";

export function getKambistaAccount(bankId: string, currency: Currency): KambistaAccount {
  const findIn = (id: string) =>
    KAMBISTA_ACCOUNTS.find((account) => account.bankId === id && account.currency === currency);

  return (findIn(bankId) ?? findIn(FALLBACK_KAMBISTA_BANK_ID))!;
}
