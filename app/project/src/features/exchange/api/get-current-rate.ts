import type { ExchangeRate } from "@/entities/exchange/types";
import { httpClient } from "@/shared/api/http-client";

type CurrentRateResponse = ExchangeRate & {
  bidChange: number;
  askChange: number;
  date: string;
};

export async function getCurrentRate(signal?: AbortSignal): Promise<ExchangeRate> {
  const { data } = await httpClient.get<CurrentRateResponse>("/v1/exchange/kambista/current", { signal });
  return { bid: data.bid, ask: data.ask };
}
