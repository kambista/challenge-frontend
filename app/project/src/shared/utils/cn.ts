import { twMerge } from "tailwind-merge";

export type ClassValue = string | number | bigint | boolean | null | undefined | ClassDictionary | ClassValue[];

type ClassDictionary = Record<string, unknown>;

function toClassName(value: ClassValue): string {
  if (!value || value === true) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "bigint") return String(value);
  if (Array.isArray(value)) return value.map(toClassName).filter(Boolean).join(" ");

  return Object.keys(value)
    .filter((key) => Boolean(value[key]))
    .join(" ");
}

/**
 * Joins conditional classes (`clsx`-style) and resolves Tailwind conflicts with `tailwind-merge`:
 * when two classes target the same property, the last one wins (`cn("px-3", "px-6")` → `"px-6"`).
 *
 * @example cn("rounded-lg py-4", disabled && "opacity-50", { "bg-primary": active }, className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(toClassName(inputs));
}
