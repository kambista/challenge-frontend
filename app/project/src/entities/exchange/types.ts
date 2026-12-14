export type Currency = "PEN" | "USD";

/** Named from Kambista's side: on "buy" it buys the user's dollars, on "sell" it sells them dollars. */
export type ExchangeOperation = "buy" | "sell";

export type ExchangeRate = {
  /** Buying price for one dollar, used on "buy". */
  bid: number;
  /** Selling price for one dollar, used on "sell". */
  ask: number;
};
