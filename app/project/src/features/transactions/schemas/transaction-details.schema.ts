import * as yup from "yup";

export const transactionDetailsSchema = yup.object({
  originBankId: yup.string().required("Selecciona el banco desde el que envías"),
  destinationAccountId: yup.string().required("Selecciona la cuenta donde recibes"),
  sourceFundId: yup.string().required("Selecciona el origen de fondos"),
});

export type TransactionDetailsFormValues = yup.InferType<typeof transactionDetailsSchema>;
