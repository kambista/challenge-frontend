const MIN_AGE = 18;

export const userRules = {
  isValidFullName: (value: string) => /^\p{L}+( \p{L}+)*$/u.test(value.trim()),
  isValidPhone: (value: string) => /^\d{9}$/.test(value),
  isAdult: (birthDate: Date, today = new Date()) =>
    new Date(birthDate.getFullYear() + MIN_AGE, birthDate.getMonth(), birthDate.getDate()) <= today,
};
