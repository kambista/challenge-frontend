import type { UseFormProps } from "react-hook-form";

export const defaultFormConfig = {
  mode: "onChange",
  reValidateMode: "onChange",
  delayError: 250,
} as const satisfies UseFormProps;
