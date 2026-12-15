import type { ExchangeOperation } from "@/entities/exchange/types";
import type { PickedFile } from "@/shared/types/file";

/** The calculator result the transaction is created from. */
export type TransactionQuote = {
  operation: ExchangeOperation;
  amountSent: number;
  amountReceived: number;
  rate: number;
  /** The coupon replaces the regular rate, which the summary shows struck through. */
  coupon: { code: string; regularRate: number } | null;
  /** Timestamp after which the quoted rate may change. */
  rateExpiresAt: number;
};

export type TransactionDetails = {
  originBankId: string;
  destinationAccountId: string;
  sourceFundId: string;
};

export type TransactionReceipt = {
  /** Code the user tracks the transaction with. */
  code: string;
  estimatedWait: string;
};

export type TransactionVoucher = PickedFile;
