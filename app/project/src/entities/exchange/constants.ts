import type { Currency, ExchangeRate } from "@/entities/exchange/types";

export const CURRENCY_NAMES: Record<Currency, string> = {
  USD: "Dólares",
  PEN: "Soles",
};

/** Used when the exchange service is down, so the app can still be tested end to end. */
export const FALLBACK_EXCHANGE_RATE: ExchangeRate = { bid: 3.4, ask: 3.46 };

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: "$",
  PEN: "S/",
};
