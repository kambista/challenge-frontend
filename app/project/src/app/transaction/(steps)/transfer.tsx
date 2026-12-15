import { Redirect, router } from "expo-router";
import { Image, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BANK_ACCOUNT_TYPE_NAMES } from "@/entities/bank-account/constants";
import { getBankAlias } from "@/entities/bank/utils";
import { CURRENCY_SYMBOLS } from "@/entities/exchange/constants";
import { getCurrenciesForOperation } from "@/entities/exchange/utils";
import { getKambistaAccount } from "@/entities/kambista-account/utils";
import { useTransactionDetails, useTransactionQuote } from "@/entities/transaction/transaction.store";
import { TransferDetailRow } from "@/features/transactions/components/transfer-detail-row";
import { Button } from "@/shared/components/base/button";
import { Text } from "@/shared/components/base/text";
import { nw } from "@/shared/styles/nw";
import { formatTime } from "@/shared/utils/date";
import { formatNumber } from "@/shared/utils/number";

export default function TransferScreen() {
  const quote = useTransactionQuote();
  const details = useTransactionDetails();

  if (!quote) return null;
  if (!details) return <Redirect href="/transaction/complete" />;

  const { origin } = getCurrenciesForOperation(quote.operation);
  const account = getKambistaAccount(details.originBankId, origin);
  const amount = quote.amountSent.toFixed(2);

  return (
    <SafeAreaView className="flex-1 bg-gray-10" edges={["bottom"]}>
      <ScrollView contentContainerClassName={nw`flex-grow px-6 pb-6 pt-[27px]`} showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between px-1.5">
          <Text className="text-xs font-medium text-gray-60">El tipo de cambio podría actualizarse a las:</Text>
          <Text className="text-base font-semibold text-gray-60">{formatTime(new Date(quote.rateExpiresAt))}</Text>
        </View>

        <View className="mt-4 items-center rounded-lg bg-white p-5">
          <Image source={require("@/assets/images/wallet.png")} />

          <Text className="mt-3 text-base font-light text-secondary">
            Transfiere desde tu app bancaria y guarda el{" "}
            <Text className="text-base font-bold text-secondary underline">número o código de operación</Text> para el
            siguiente paso.
          </Text>

          <View className="mx-4 mt-4 gap-3 self-stretch rounded-lg border border-gray-25 px-[25px] py-[13px]">
            <TransferDetailRow label="Banco" value={getBankAlias(account.bankId)} />
            <TransferDetailRow
              label="Monto"
              value={`${CURRENCY_SYMBOLS[origin]} ${formatNumber(quote.amountSent, 2)}`}
              copyValue={amount}
              copyable
            />
            <TransferDetailRow label="Número de cuenta" value={account.number} copyable />
            <TransferDetailRow label="RUC" value={account.ruc} copyable />
            <TransferDetailRow label="Titular de la cuenta" value={account.holder} />
            <TransferDetailRow label="Tipo de cuenta" value={BANK_ACCOUNT_TYPE_NAMES[account.type]} />
          </View>
        </View>

        <View className="mt-auto pt-8">
          <Button title="Ya hice mi transferencia" onPress={() => router.push("/transaction/voucher")} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
