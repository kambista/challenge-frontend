import { BANKS } from "@/entities/bank/mocks";

export function getBankAlias(bankId: string) {
  return BANKS.find((bank) => bank.id === bankId)?.alias ?? "";
}
