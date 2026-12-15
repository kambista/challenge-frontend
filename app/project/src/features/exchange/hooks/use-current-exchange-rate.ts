import { isCancel } from "axios";
import { useEffect } from "react";

import { useExchangeRateStore } from "@/entities/exchange/exchange-rate.store";
import { getCurrentRate } from "@/features/exchange/api/get-current-rate";
import { resolveApiError } from "@/shared/api/api-error";
import { useErrorSheetStore } from "@/shared/stores/error-sheet.store";

/** Loads the current rates into the global store when the screen mounts. */
export function useCurrentExchangeRate() {
  useEffect(() => {
    const controller = new AbortController();

    getCurrentRate(controller.signal)
      .then(useExchangeRateStore.actions.setRate)
      .catch((error: unknown) => {
        if (isCancel(error)) return;
        useErrorSheetStore.actions.show(resolveApiError(error));
      });

    return () => controller.abort();
  }, []);
}
