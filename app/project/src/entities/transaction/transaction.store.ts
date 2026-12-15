import { create } from "zustand";

import type {
  TransactionDetails,
  TransactionQuote,
  TransactionReceipt,
  TransactionVoucher,
} from "@/entities/transaction/types";

const RATE_HOLD_MS = 15 * 60 * 1000;

type TransactionState = {
  quote: TransactionQuote | null;
  details: TransactionDetails | null;
  voucher: TransactionVoucher | null;
  receipt: TransactionReceipt | null;
  /** Set once the voucher is sent: the flow's routes guard on it, so nothing before the receipt can be reopened. */
  isCommitted: boolean;
};

const initialState: TransactionState = {
  quote: null,
  details: null,
  voucher: null,
  receipt: null,
  isCommitted: false,
};

const store = create<TransactionState>()(() => initialState);

const actions = {
  start: (quote: Omit<TransactionQuote, "rateExpiresAt">) =>
    store.setState({ ...initialState, quote: { ...quote, rateExpiresAt: Date.now() + RATE_HOLD_MS } }),
  saveDetails: (details: TransactionDetails) => store.setState({ details }),
  commit: (voucher: TransactionVoucher, receipt: TransactionReceipt) =>
    store.setState({ voucher, receipt, isCommitted: true }),
  reset: () => store.setState(initialState),
};

export const useTransactionStore = Object.assign(store, { actions });

export const useTransactionQuote = () => useTransactionStore((state) => state.quote);
export const useTransactionDetails = () => useTransactionStore((state) => state.details);
export const useIsTransactionCommitted = () => useTransactionStore((state) => state.isCommitted);
