import type { Currency, ExchangeOperation, ExchangeRate } from "@/entities/exchange/types";

export function getCurrenciesForOperation(operation: ExchangeOperation): { origin: Currency; destination: Currency } {
  return operation === "buy" ? { origin: "USD", destination: "PEN" } : { origin: "PEN", destination: "USD" };
}

export function getRateForOperation(operation: ExchangeOperation, rate: ExchangeRate) {
  return operation === "buy" ? rate.bid : rate.ask;
}

/** The amount received in the other currency: dollars are bought at the bid, and sold at the ask. */
export function convertAmount(origin: Currency, amount: number, rate: ExchangeRate) {
  const converted = origin === "USD" ? amount * rate.bid : amount / rate.ask;
  return Math.round(converted * 100) / 100;
}

export function getOppositeOperation(operation: ExchangeOperation): ExchangeOperation {
  return operation === "buy" ? "sell" : "buy";
}
