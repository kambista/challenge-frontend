export const bankAccountRules = {
  isValidAccountNumber: (value: string) => /^\d+$/.test(value),
};
