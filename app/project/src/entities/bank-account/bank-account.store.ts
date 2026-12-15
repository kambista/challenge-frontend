import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";

import { BANK_ACCOUNTS } from "@/entities/bank-account/mocks";
import type { BankAccount } from "@/entities/bank-account/types";
import type { Currency } from "@/entities/exchange/types";

type BankAccountState = {
  accounts: BankAccount[];
};

const store = create<BankAccountState>()(() => ({
  accounts: BANK_ACCOUNTS,
}));

const actions = {
  add: (account: Omit<BankAccount, "id">) => {
    const saved: BankAccount = { ...account, id: String(Date.now()) };
    store.setState((state) => ({ accounts: [...state.accounts, saved] }));
    return saved;
  },
};

export const useBankAccountStore = Object.assign(store, { actions });

// The filter returns a new array on every call; useShallow keeps it from re-rendering while the accounts are the same.
export const useBankAccounts = (currency: Currency) =>
  useBankAccountStore(useShallow((state) => state.accounts.filter((account) => account.currency === currency)));
