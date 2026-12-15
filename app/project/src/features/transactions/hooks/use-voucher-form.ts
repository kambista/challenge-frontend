import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { useTransactionStore } from "@/entities/transaction/transaction.store";
import { submitTransaction } from "@/features/transactions/api/submit-transaction";
import { type VoucherFormValues, voucherSchema } from "@/features/transactions/schemas/voucher.schema";
import { resolveApiError } from "@/shared/api/api-error";
import { defaultFormConfig } from "@/shared/config/form";
import { useErrorSheetStore } from "@/shared/stores/error-sheet.store";

export function useVoucherForm() {
  const form = useForm<VoucherFormValues>({
    resolver: yupResolver(voucherSchema),
    ...defaultFormConfig,
  });
  const { isValid, isSubmitting } = form.formState;

  const submit = form.handleSubmit(async ({ voucher }) => {
    const { quote, details } = useTransactionStore.getState();
    if (!quote || !details) return;

    try {
      const receipt = await submitTransaction({ quote, details, voucher });
      // Committing flips the flow's route guard, which takes the user to the success screen.
      useTransactionStore.actions.commit(voucher, receipt);
    } catch (error) {
      useErrorSheetStore.actions.show(resolveApiError(error));
    }
  });

  const onSubmit = () => {
    submit();
  };

  return {
    control: form.control,
    onSubmit,
    isSubmitting,
    canSubmit: isValid && !isSubmitting,
  };
}
