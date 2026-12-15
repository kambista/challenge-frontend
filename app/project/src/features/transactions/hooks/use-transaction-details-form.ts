import { yupResolver } from "@hookform/resolvers/yup";
import { router } from "expo-router";
import { useForm } from "react-hook-form";

import { useTransactionStore } from "@/entities/transaction/transaction.store";
import {
  type TransactionDetailsFormValues,
  transactionDetailsSchema,
} from "@/features/transactions/schemas/transaction-details.schema";
import { defaultFormConfig } from "@/shared/config/form";

const emptyValues: TransactionDetailsFormValues = {
  originBankId: "",
  destinationAccountId: "",
  sourceFundId: "",
};

export function useTransactionDetailsForm() {
  const form = useForm<TransactionDetailsFormValues>({
    resolver: yupResolver(transactionDetailsSchema),
    defaultValues: useTransactionStore.getState().details ?? emptyValues,
    ...defaultFormConfig,
  });
  const { isValid } = form.formState;

  const submit = form.handleSubmit((details) => {
    useTransactionStore.actions.saveDetails(details);
    router.push("/transaction/transfer");
  });

  const onSubmit = () => {
    submit();
  };

  const selectDestinationAccount = (accountId: string) => {
    form.setValue("destinationAccountId", accountId, { shouldValidate: true, shouldTouch: true });
  };

  return {
    control: form.control,
    onSubmit,
    selectDestinationAccount,
    canSubmit: isValid,
  };
}
