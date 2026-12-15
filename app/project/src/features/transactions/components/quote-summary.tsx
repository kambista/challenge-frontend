import type { ReactNode } from "react";
import { View } from "react-native";

import { CURRENCY_SYMBOLS } from "@/entities/exchange/constants";
import { getCurrenciesForOperation } from "@/entities/exchange/utils";
import type { TransactionQuote } from "@/entities/transaction/types";
import { Text } from "@/shared/components/base/text";
import { nw } from "@/shared/styles/nw";
import { cn } from "@/shared/utils/cn";
import { formatNumber } from "@/shared/utils/number";

const RATE_DECIMALS = 3;

type QuoteSummaryProps = {
  quote: TransactionQuote;
  className?: string;
};

export function QuoteSummary({ quote, className }: QuoteSummaryProps) {
  const { origin, destination } = getCurrenciesForOperation(quote.operation);

  return (
    <View className={cn(nw`gap-2 rounded-lg bg-white px-4 py-3`, className)}>
      <SummaryRow label="Tú envías" value={`${CURRENCY_SYMBOLS[origin]} ${formatNumber(quote.amountSent, 2)}`} />
      <SummaryRow
        label="Tú recibes"
        value={`${CURRENCY_SYMBOLS[destination]} ${formatNumber(quote.amountReceived, 2)}`}
      />
      {quote.coupon && <SummaryRow label="Cupón aplicado" value={quote.coupon.code} />}

      <View className="flex-row items-center justify-between border-t border-secondary pt-2">
        <Text className="text-xs font-bold text-secondary">Tipo de cambio utilizado</Text>
        <Text className="text-sm font-bold text-secondary">
          {quote.coupon && (
            <Text className="text-sm font-bold text-red line-through">
              {formatNumber(quote.coupon.regularRate, RATE_DECIMALS)}{" "}
            </Text>
          )}
          {formatNumber(quote.rate, RATE_DECIMALS)}
        </Text>
      </View>
    </View>
  );
}

function SummaryRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className="font-medium text-secondary">{label}</Text>
      <Text className="font-bold text-secondary">{value}</Text>
    </View>
  );
}
