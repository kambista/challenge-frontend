import { nw } from "@/shared/styles/nw";
import { type ClassValue, cn } from "@/shared/utils/cn";

type FieldBoxState = {
  invalid?: boolean;
  disabled?: boolean;
};

export function fieldBoxClassName({ invalid, disabled }: FieldBoxState, ...overrides: ClassValue[]) {
  return cn(
    nw`h-11 flex-row items-center gap-2 rounded-lg border border-gray-25 px-4`,
    invalid && nw`border-red`,
    disabled && nw`opacity-50`,
    ...overrides,
  );
}
