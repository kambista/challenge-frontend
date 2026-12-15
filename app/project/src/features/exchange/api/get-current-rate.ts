import { isCancel } from "axios";

import { FALLBACK_EXCHANGE_RATE } from "@/entities/exchange/constants";
import type { ExchangeRate } from "@/entities/exchange/types";
import { httpClient } from "@/shared/api/http-client";

type CurrentRateResponse = ExchangeRate & {
  bidChange: number;
  askChange: number;
  date: string;
};

export async function getCurrentRate(signal?: AbortSignal): Promise<ExchangeRate> {
  try {
    const { data } = await httpClient.get<CurrentRateResponse>("/v1/exchange/kambista/current", { signal });
    return { bid: data.bid, ask: data.ask };
  } catch (error) {
    if (isCancel(error)) throw error;
    // The service went down during development; the fixed rate keeps the calculator usable.
    return FALLBACK_EXCHANGE_RATE;
  }
}
