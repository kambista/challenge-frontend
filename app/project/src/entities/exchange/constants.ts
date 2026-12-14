import type { Currency } from "@/entities/exchange/types";

export const CURRENCY_NAMES: Record<Currency, string> = {
  USD: "Dólares",
  PEN: "Soles",
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: "$",
  PEN: "S/",
};
