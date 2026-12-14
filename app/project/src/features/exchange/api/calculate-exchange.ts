import type { Currency, ExchangeRate } from "@/entities/exchange/types";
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

export async function calculateExchange(
  { origin, destination, amount }: CalculateExchangeParams,
  signal?: AbortSignal,
): Promise<ExchangeCalculation> {
  const { data } = await httpClient.get<CalculationResponse>("/v1/exchange/calculates", {
    params: { originCurrency: origin, destinationCurrency: destination, amount, active: "S" },
    signal,
  });

  return {
    rate: data.rate,
    exchange: data.exchange,
    currentRate: { bid: data.tc.bid, ask: data.tc.ask },
    canOperate: data.data.operate,
    message: data.data.msg,
    savings: { amount: Number(data.savings.amount), currencySymbol: data.savings.currency },
  };
}
