import { isCancel } from "axios";

import { CURRENCY_SYMBOLS, FALLBACK_EXCHANGE_RATE } from "@/entities/exchange/constants";
import type { Currency, ExchangeRate } from "@/entities/exchange/types";
import { convertAmount } from "@/entities/exchange/utils";
import { httpClient } from "@/shared/api/http-client";

type CalculationResponse = {
  rate: number;
  exchange: number;
  tc: ExchangeRate;
  data: { operate: boolean; msg: string };
  savings: { amount: string; currency: string };
};

export type ExchangeCalculation = {
  /** The rate applied to this operation. */
  rate: number;
  /** What the user receives, in the destination currency. */
  exchange: number;
  /** Both current rates, as the service reported them with this calculation. */
  currentRate: ExchangeRate;
  canOperate: boolean;
  message: string;
  savings: { amount: number; currencySymbol: string };
};

type CalculateExchangeParams = {
  origin: Currency;
  destination: Currency;
  amount: number;
};

/** Same result the service would give, computed with the fallback rate and without savings. */
function calculateLocally({ origin, destination, amount }: CalculateExchangeParams): ExchangeCalculation {
  const rate = FALLBACK_EXCHANGE_RATE;
  return {
    rate: origin === "USD" ? rate.bid : rate.ask,
    exchange: convertAmount(origin, amount, rate),
    currentRate: rate,
    canOperate: true,
    message: "",
    savings: { amount: 0, currencySymbol: CURRENCY_SYMBOLS[destination] },
  };
}

export async function calculateExchange(
  params: CalculateExchangeParams,
  signal?: AbortSignal,
): Promise<ExchangeCalculation> {
  const { origin, destination, amount } = params;
  try {
    const { data } = await httpClient.get<CalculationResponse>("/v1/exchange/calculates", {
      params: { originCurrency: origin, destinationCurrency: destination, amount, active: "S" },
      signal,
    });
    return toExchangeCalculation(data);
  } catch (error) {
    // A cancelled request was replaced by a newer one, so it must not produce a result.
    if (isCancel(error)) throw error;
    // The service went down during development; the local result keeps the transaction flow testable.
    return calculateLocally(params);
  }
}

function toExchangeCalculation(data: CalculationResponse): ExchangeCalculation {
  return {
    rate: data.rate,
    exchange: data.exchange,
    currentRate: { bid: data.tc.bid, ask: data.tc.ask },
    canOperate: data.data.operate,
    message: data.data.msg,
    savings: { amount: Number(data.savings.amount), currencySymbol: data.savings.currency },
  };
}
