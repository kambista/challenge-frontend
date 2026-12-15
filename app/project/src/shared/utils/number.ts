/** Formats with fixed decimals and comma thousands, e.g. 34560 → "34,560.00" */
export function formatNumber(value: number, decimals: number) {
  "worklet";
  const [integer, fraction] = value.toFixed(decimals).split(".");
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fraction ? `${grouped}.${fraction}` : grouped;
}

const AMOUNT_DECIMALS = 2;

/** Masks a money field while typing to the "1234.56" format: digits, one decimal point and up to two decimals. */
export function maskAmount(text: string) {
  // force both , and . to work as the decimal separator.
  const [integerDigits, ...decimalParts] = text
    .replace(/,/g, ".")
    .replace(/[^\d.]/g, "")
    .split(".");
  const integer = integerDigits.replace(/^0+(?=\d)/, "");
  if (decimalParts.length === 0) return integer;
  return `${integer || "0"}.${decimalParts.join("").slice(0, AMOUNT_DECIMALS)}`;
}

/**
 * The longest a masked amount may grow while the cursor sits at `cursor`.
 * Once the decimals are full, the field itself must refuse a third one: letting it in and masking it out
 * afterwards makes the digit flash on screen. Before the point the amount stays free to grow.
 */
export function getAmountMaxLength(amount: string, cursor: number) {
  const pointIndex = amount.indexOf(".");
  const decimalsFull = pointIndex !== -1 && amount.length - pointIndex - 1 >= AMOUNT_DECIMALS;
  return decimalsFull && cursor > pointIndex ? amount.length : undefined;
}
