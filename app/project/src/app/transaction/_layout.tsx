import { Stack } from "expo-router";

import { useIsTransactionCommitted } from "@/entities/transaction/transaction.store";

export default function TransactionLayout() {
  const isCommitted = useIsTransactionCommitted();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isCommitted}>
        <Stack.Screen name="(steps)" />
      </Stack.Protected>
      <Stack.Screen name="success" />
    </Stack>
  );
}
