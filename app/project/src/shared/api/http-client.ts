import { create as createAxiosInstance, isAxiosError } from "axios";

import { ApiRequestError } from "@/shared/api/api-error";
import { toApiError } from "@/shared/api/api-error-response";
import { API_BASE_URL, API_TIMEOUT_MS } from "@/shared/config/api";

export const httpClient = createAxiosInstance({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: { Accept: "application/json" },
});

// Turns the API's error body into an ApiRequestError, so callers handle mocked and real failures the same way.
httpClient.interceptors.response.use(undefined, (error: unknown) => {
  const apiError = isAxiosError(error) ? toApiError(error.response?.data) : null;
  return Promise.reject(apiError ? new ApiRequestError(apiError) : error);
});
