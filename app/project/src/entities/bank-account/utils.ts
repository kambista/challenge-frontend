const VISIBLE_DIGITS = 4;

/** Shows only the last digits, as the account lists do: "******4444". */
export function maskAccountNumber(number: string) {
  return `******${number.slice(-VISIBLE_DIGITS)}`;
}
