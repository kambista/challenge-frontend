import { create } from "zustand";

import type { ExchangeRate } from "@/entities/exchange/types";

type ExchangeRateState = {
  rate: ExchangeRate | null;
};

const store = create<ExchangeRateState>()(() => ({
  rate: null,
}));

const actions = {
  setRate: (rate: ExchangeRate) => store.setState({ rate }),
};

export const useExchangeRateStore = Object.assign(store, { actions });

export const useExchangeRate = () => useExchangeRateStore((state) => state.rate);
