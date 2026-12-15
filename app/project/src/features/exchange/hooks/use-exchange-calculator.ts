import { isCancel } from "axios";
import { router } from "expo-router";
import { useEffect, useState } from "react";

import { useExchangeRate, useExchangeRateStore } from "@/entities/exchange/exchange-rate.store";
import type { ExchangeOperation } from "@/entities/exchange/types";
import { getCurrenciesForOperation, getOppositeOperation } from "@/entities/exchange/utils";
import { useTransactionStore } from "@/entities/transaction/transaction.store";
import { calculateExchange, type ExchangeCalculation } from "@/features/exchange/api/calculate-exchange";
import { resolveApiError } from "@/shared/api/api-error";
import { useBoolean } from "@/shared/hooks/use-boolean";
import { useErrorSheetStore } from "@/shared/stores/error-sheet.store";
import { maskAmount } from "@/shared/utils/number";

// Waits for a pause in typing, so a quote is requested per amount and not per keystroke.
const CALCULATION_DEBOUNCE_MS = 400;
const INITIAL_AMOUNT = "1000";

export function useExchangeCalculator() {
  const rate = useExchangeRate();
  const [operation, setOperation] = useState<ExchangeOperation>("buy");
  const [amount, setAmount] = useState(INITIAL_AMOUNT);
  const [calculation, setCalculation] = useState<ExchangeCalculation | null>(null);
  const isLoading = useBoolean(true);

  const numericAmount = Number(amount);
  const hasAmount = numericAmount > 0;

  useEffect(() => {
    if (!hasAmount) return;

    const controller = new AbortController();
    const timeout = setTimeout(async () => {
      try {
        const result = await calculateExchange(
          { ...getCurrenciesForOperation(operation), amount: numericAmount },
          controller.signal,
        );
        setCalculation(result);
        useExchangeRateStore.actions.setRate(result.currentRate);
      } catch (error) {
        if (isCancel(error)) return;
        useErrorSheetStore.actions.show(resolveApiError(error));
      }
      isLoading.setFalse();
    }, CALCULATION_DEBOUNCE_MS);

    // A newer amount or operation cancels this request, so a late answer can never overwrite a newer one.
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [operation, numericAmount, hasAmount]);

  const changeAmount = (text: string) => {
    const next = maskAmount(text);
    setAmount(next);
    if (Number(next) > 0) {
      isLoading.setTrue();
      return;
    }
    // Nothing to quote: the result drops to zero at once instead of waiting for the debounce.
    setCalculation(null);
    isLoading.setFalse();
  };

  const selectOperation = (next: ExchangeOperation) => {
    if (next === operation) return;
    setOperation(next);
    if (hasAmount) isLoading.setTrue();
  };

  const isCalculating = hasAmount && isLoading.value;
  const quotedCalculation = hasAmount && !isCalculating && calculation?.canOperate ? calculation : null;

  const startTransaction = () => {
    if (!quotedCalculation) return;
    useTransactionStore.actions.start({
      operation,
      amountSent: numericAmount,
      amountReceived: quotedCalculation.exchange,
      rate: quotedCalculation.rate,
      coupon: null,
    });
    router.push("/transaction/complete");
  };

  return {
    rate,
    operation,
    ...getCurrenciesForOperation(operation),
    amount,
    changeAmount,
    selectOperation,
    swapCurrencies: () => selectOperation(getOppositeOperation(operation)),
    received: calculation?.exchange ?? 0,
    savings: calculation?.savings,
    isCalculating,
    canStartTransaction: quotedCalculation !== null,
    startTransaction,
  };
}
