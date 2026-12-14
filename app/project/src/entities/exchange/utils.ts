import type { Currency, ExchangeOperation, ExchangeRate } from "@/entities/exchange/types";

export function getCurrenciesForOperation(operation: ExchangeOperation): { origin: Currency; destination: Currency } {
  return operation === "buy" ? { origin: "USD", destination: "PEN" } : { origin: "PEN", destination: "USD" };
}

export function getRateForOperation(operation: ExchangeOperation, rate: ExchangeRate) {
  return operation === "buy" ? rate.bid : rate.ask;
}

export function getOppositeOperation(operation: ExchangeOperation): ExchangeOperation {
  return operation === "buy" ? "sell" : "buy";
}
