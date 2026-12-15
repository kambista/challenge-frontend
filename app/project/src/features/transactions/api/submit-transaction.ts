import type {
  TransactionDetails,
  TransactionQuote,
  TransactionReceipt,
  TransactionVoucher,
} from "@/entities/transaction/types";

type SubmitTransactionParams = {
  quote: TransactionQuote;
  details: TransactionDetails;
  voucher: TransactionVoucher;
};

const CODE_LENGTH = 7;

function createTrackingCode() {
  return `km${Math.random()
    .toString(36)
    .slice(2, 2 + CODE_LENGTH)}`;
}

export async function submitTransaction(_params: SubmitTransactionParams): Promise<TransactionReceipt> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  return {
    code: createTrackingCode(),
    estimatedWait: "15 min",
  };
}
