import { Redirect, Stack, usePathname } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTransactionQuote } from "@/entities/transaction/transaction.store";
import { TransactionStepper } from "@/features/transactions/components/transaction-stepper";
import { ScreenHeader } from "@/shared/components/screen-header";

const STEPS = [
  { pathname: "/transaction/complete", title: "Completa los datos", label: "Completa" },
  { pathname: "/transaction/transfer", title: "Transfiere a Kambista", label: "Transfiere" },
  { pathname: "/transaction/voucher", title: "Envía tu constancia", label: "Constancia" },
] as const;

const STEP_LABELS = STEPS.map((step) => step.label);

export default function TransactionStepsLayout() {
  const pathname = usePathname();
  const quote = useTransactionQuote();

  // Every step reads the quote, so the flow only opens after the calculator starts a transaction.
  if (!quote) return <Redirect href="/" />;

  const current = Math.max(
    0,
    STEPS.findIndex((step) => step.pathname === pathname),
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-10" edges={["top"]}>
      <ScreenHeader title={STEPS[current].title} />
      <TransactionStepper steps={STEP_LABELS} current={current} className="mx-6 mt-4" />
      {/* Each step paints its own background: a transparent one let the leaving step show through mid-slide. */}
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaView>
  );
}
