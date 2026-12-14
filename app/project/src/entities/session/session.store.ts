import { create } from "zustand";

import type { User, UserProfile } from "@/entities/user/types";

type SessionState = {
  user: User | null;
};

const store = create<SessionState>()(() => ({
  // TODO: temporary, starts signed in and past onboarding to work on the main app. Restore to null.
  user: {
    id: "mock-id",
    email: "user@kambista.com",
    profile: {
      fullName: "Usuario Kambista",
      documentType: "dni",
      documentNumber: "87654321",
      phone: "987654321",
      birthDate: "15/04/1995",
      previousExchangePlace: "1",
    },
    onboardingCompleted: true,
  },
}));

const actions = {
  signIn: (user: User) => store.setState({ user }),
  signOut: () => store.setState({ user: null }),
  updateProfile: (profile: UserProfile) =>
    store.setState((state) => (state.user ? { user: { ...state.user, profile } } : state)),
  completeOnboarding: () =>
    store.setState((state) => (state.user ? { user: { ...state.user, onboardingCompleted: true } } : state)),
};

export const useSessionStore = Object.assign(store, { actions });

export const useIsLoggedIn = () => useSessionStore((state) => state.user !== null);
export const useUserProfile = () => useSessionStore((state) => state.user?.profile ?? null);
export const useIsOnboardingDone = () => useSessionStore((state) => state.user?.onboardingCompleted ?? false);
