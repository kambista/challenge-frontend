import type { KambistaAccount } from "@/entities/kambista-account/types";

const KAMBISTA = { type: "checking", ruc: "20601708141", holder: "Kambista SAC" } as const;

export const KAMBISTA_ACCOUNTS: KambistaAccount[] = [
  { ...KAMBISTA, bankId: "1", currency: "PEN", number: "1937654321098" },
  { ...KAMBISTA, bankId: "1", currency: "USD", number: "1937654321187" },
  { ...KAMBISTA, bankId: "2", currency: "PEN", number: "2010100000000" },
  { ...KAMBISTA, bankId: "2", currency: "USD", number: "2010100000001" },
  { ...KAMBISTA, bankId: "3", currency: "PEN", number: "0011022233344" },
  { ...KAMBISTA, bankId: "3", currency: "USD", number: "0011022233355" },
  { ...KAMBISTA, bankId: "5", currency: "PEN", number: "0007654321000" },
  { ...KAMBISTA, bankId: "5", currency: "USD", number: "0007654321111" },
];

/** Interbank receives interbank transfers from the banks Kambista has no account in. */
export const FALLBACK_KAMBISTA_BANK_ID = "2";
