/**
 * Returns the string unchanged. It only exists so Tailwind IntelliSense and Prettier recognize the classes inside.
 *
 * @example const base = nw`h-11 rounded-lg border border-gray-25`;
 */
export function nw(strings: TemplateStringsArray, ...values: (string | number)[]): string {
  return String.raw({ raw: strings }, ...values);
}
