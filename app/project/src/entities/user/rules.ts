const MIN_AGE = 18;

const latestBirthDate = (today = new Date()) =>
  new Date(today.getFullYear() - MIN_AGE, today.getMonth(), today.getDate());

export const userRules = {
  isValidFullName: (value: string) => /^\p{L}+( \p{L}+)*$/u.test(value.trim()),
  isValidPhone: (value: string) => /^\d{9}$/.test(value),
  latestBirthDate,
  isAdult: (birthDate: Date, today = new Date()) => birthDate <= latestBirthDate(today),
};
