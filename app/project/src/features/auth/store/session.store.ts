import { create } from "zustand";

import type { User } from "@/entities/user/types";

type SessionState = {
  user: User | null;
};

const store = create<SessionState>()(() => ({
  user: null,
}));

const actions = {
  signIn: (user: User) => store.setState({ user }),
  signOut: () => store.setState({ user: null }),
  completeOnboarding: () =>
    store.setState((state) => (state.user ? { user: { ...state.user, onboardingCompleted: true } } : state)),
};

export const useSessionStore = Object.assign(store, { actions });

export const useIsLoggedIn = () => useSessionStore((state) => state.user !== null);
export const useIsOnboardingDone = () => useSessionStore((state) => state.user?.onboardingCompleted ?? false);
