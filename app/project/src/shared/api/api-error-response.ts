import { type APIError, DEFAULT_ERROR_TITLE } from "@/shared/api/api-error";

/** The error body the Kambista API actually sends. */
type ApiErrorResponse = {
  error: {
    statusCode: number;
    name: string;
    message: string;
  };
};

function isApiErrorResponse(value: unknown): value is ApiErrorResponse {
  if (typeof value !== "object" || value === null) return false;
  const { error } = value as Partial<ApiErrorResponse>;
  return typeof error?.name === "string" && typeof error.message === "string";
}

/** Maps the API's error body to the APIError format the app shows, or returns null when it is not one. */
export function toApiError(body: unknown): APIError | null {
  if (!isApiErrorResponse(body)) return null;
  const { name, message } = body.error;
  // The API sends no title, so every error it reports uses the app's default one.
  return { success: false, data: { name, title: DEFAULT_ERROR_TITLE, message } };
}
