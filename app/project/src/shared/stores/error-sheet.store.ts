import { create } from "zustand";

import type { APIError } from "@/shared/api/api-error";

type ErrorSheetState = {
  error: APIError | null;
  visible: boolean;
};

const store = create<ErrorSheetState>()(() => ({
  error: null,
  visible: false,
}));

const actions = {
  show: (error: APIError) => store.setState({ error, visible: true }),
  // Keeps the error so the sheet still shows it while it slides out.
  dismiss: () => store.setState({ visible: false }),
};

export const useErrorSheetStore = Object.assign(store, { actions });
