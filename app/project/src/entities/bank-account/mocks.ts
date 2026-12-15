import type { BankAccount } from "@/entities/bank-account/types";

// There is no accounts service, so the user starts with these accounts.
export const BANK_ACCOUNTS: BankAccount[] = [
  { id: "1", bankId: "5", type: "savings", currency: "PEN", number: "0001234444", alias: "Ahorros" },
  { id: "2", bankId: "1", type: "checking", currency: "PEN", number: "1910004444", alias: "Sueldo" },
  { id: "3", bankId: "2", type: "savings", currency: "USD", number: "8980004444", alias: "Dólares" },
];
