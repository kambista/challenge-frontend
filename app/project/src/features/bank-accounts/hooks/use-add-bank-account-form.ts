import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { useBankAccountStore } from "@/entities/bank-account/bank-account.store";
import type { BankAccount } from "@/entities/bank-account/types";
import type { Currency } from "@/entities/exchange/types";
import {
  type AddBankAccountFormValues,
  addBankAccountSchema,
} from "@/features/bank-accounts/schemas/add-bank-account.schema";
import { defaultFormConfig } from "@/shared/config/form";

type UseAddBankAccountFormOptions = {
  defaultCurrency: Currency;
  onSaved: (account: BankAccount) => void;
};

export function useAddBankAccountForm({ defaultCurrency, onSaved }: UseAddBankAccountFormOptions) {
  const form = useForm<AddBankAccountFormValues>({
    resolver: yupResolver(addBankAccountSchema),
    defaultValues: { bankId: "", currency: defaultCurrency, number: "", alias: "", isOwnAccount: false },
    ...defaultFormConfig,
  });
  const { isValid, isSubmitting } = form.formState;

  // There is no accounts service, so saving only adds it to the local store.
  const submit = form.handleSubmit(({ isOwnAccount, ...account }) => {
    onSaved(useBankAccountStore.actions.add(account));
  });

  const onSubmit = () => {
    submit();
  };

  return {
    control: form.control,
    onSubmit,
    canSubmit: isValid && !isSubmitting,
  };
}
