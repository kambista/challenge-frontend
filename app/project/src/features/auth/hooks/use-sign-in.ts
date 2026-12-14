import type { User } from "@/entities/user/types";
import { useSessionStore } from "@/entities/session/session.store";

type SignInCredentials = {
  email: string;
  password: string;
};

// TODO: temporal mock: swap with api.
const MOCK_CREDENTIALS: SignInCredentials = {
  email: "user@kambista.com",
  password: "kambista123",
};

async function mockSignIn({ email, password }: SignInCredentials): Promise<User> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const isValid = email.toLowerCase() === MOCK_CREDENTIALS.email && password === MOCK_CREDENTIALS.password;
  if (!isValid) throw new Error("Invalid credentials");

  return { id: "mock-id", email, profile: null, onboardingCompleted: false };
}

export function useSignIn() {
  const signIn = async (credentials: SignInCredentials) => {
    const user = await mockSignIn(credentials);
    useSessionStore.actions.signIn(user);
  };

  return { signIn };
}
