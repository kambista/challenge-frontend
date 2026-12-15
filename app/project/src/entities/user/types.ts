export type UserProfile = {
  fullName: string;
  documentType: string;
  documentNumber: string;
  phone: string;
  birthDate: string;
  previousExchangePlace: string;
};

export type User = {
  id: string;
  email: string;
  profile: UserProfile | null;
  onboardingCompleted: boolean;
};
