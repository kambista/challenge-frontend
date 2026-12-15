import { View } from "react-native";

import { CURRENCY_NAMES, CURRENCY_SYMBOLS } from "@/entities/exchange/constants";
import { AmountInput } from "@/features/exchange/components/exchange-calculator/amount-input";
import { AmountRow } from "@/features/exchange/components/exchange-calculator/amount-row";
import { CouponField } from "@/features/exchange/components/exchange-calculator/coupon-field";
import { OperationTabs } from "@/features/exchange/components/exchange-calculator/operation-tabs";
import { SwapCurrenciesButton } from "@/features/exchange/components/exchange-calculator/swap-currencies-button";
import { useCurrentExchangeRate } from "@/features/exchange/hooks/use-current-exchange-rate";
import { useExchangeCalculator } from "@/features/exchange/hooks/use-exchange-calculator";
import { AnimatedNumber } from "@/shared/components/animated-number";
import { Button } from "@/shared/components/base/button";
import { Text } from "@/shared/components/base/text";
import { StarSolidIcon } from "@/shared/components/icons/star-solid-icon";

export function ExchangeCalculator() {
  useCurrentExchangeRate();
  const {
    rate,
    operation,
    origin,
    destination,
    amount,
    changeAmount,
    selectOperation,
    swapCurrencies,
    received,
    savings,
    canStartTransaction,
    startTransaction,
  } = useExchangeCalculator();

  return (
    <View>
      <View className="gap-[1px]">
        <OperationTabs operation={operation} rate={rate} onSelect={selectOperation} />

        <View className="rounded-b-lg bg-white px-[14px] pb-[18px] pt-8">
          <View className="gap-2.5">
            <AmountRow label="¿Cuánto envías?" currency={CURRENCY_NAMES[origin]}>
              <AmountInput value={amount} onChangeText={changeAmount} />
            </AmountRow>
            <AmountRow label="Entonces recibes" currency={CURRENCY_NAMES[destination]}>
              <AnimatedNumber value={received} className="text-xl font-bold text-secondary" />
            </AmountRow>
            <SwapCurrenciesButton
              operation={operation}
              onPress={swapCurrencies}
              className="absolute right-[80px] top-1/2 -mt-[31px]"
            />
          </View>

          <View className="mt-2 flex-row justify-between">
            <View className="gap-1">
              <Text className="font-medium text-secondary">Ahorro estimado:</Text>
              <View className="flex-row items-center">
                <Text className="font-semibold text-secondary">
                  {savings?.currencySymbol ?? CURRENCY_SYMBOLS[destination]}{" "}
                </Text>
                <AnimatedNumber value={savings?.amount ?? 0} className="font-semibold text-secondary" />
              </View>
            </View>
            <View className="items-end gap-1">
              <Text className="font-medium text-secondary">Koins</Text>
              <Text className="font-semibold text-secondary">10,000</Text>
            </View>
          </View>

          <CouponField className="mt-5" />

          <View className="mt-[26px] flex-row items-center justify-center gap-2">
            <StarSolidIcon size={20} />
            <View>
              <Text className="text-sm font-medium text-secondary">¿Monto mayor a $5.000 o S/18.000?</Text>
              <Text className="text-xs font-bold text-secondary underline">¡Obtén un Tipo de Cambio Preferencial!</Text>
            </View>
          </View>
        </View>
      </View>

      <Button title="Iniciar operación" className="mt-4" disabled={!canStartTransaction} onPress={startTransaction} />
    </View>
  );
}
