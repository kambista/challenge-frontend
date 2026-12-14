export type APIError = {
  success: false;
  data: {
    name: string;
    title: string;
    message: string;
  };
};

export const DEFAULT_ERROR_TITLE = "¡Vaya!";

export class ApiRequestError extends Error {
  constructor(readonly response: APIError) {
    super(response.data.message);
    this.name = "ApiRequestError";
  }
}

export const SERVER_ERROR: APIError = {
  success: false,
  data: {
    name: "SERVER_ERROR",
    title: DEFAULT_ERROR_TITLE,
    message: "Tuvimos un problema con nuestro servicio. Inténtalo de nuevo en unos minutos.",
  },
};

// Client-side fallback for failures that never reached the API as a response, such as a lost connection.
export const UNEXPECTED_ERROR: APIError = {
  success: false,
  data: {
    name: "UNEXPECTED_ERROR",
    title: DEFAULT_ERROR_TITLE,
    message: "Ocurrió un error inesperado. Inténtalo de nuevo en unos minutos.",
  },
};

export function resolveApiError(error: unknown): APIError {
  if (error instanceof ApiRequestError) return error.response;
  return UNEXPECTED_ERROR;
}
