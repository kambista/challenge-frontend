import { useSessionStore } from "@/entities/session/session.store";
import type { User } from "@/entities/user/types";
import { ApiRequestError, resolveApiError, SERVER_ERROR } from "@/shared/api/api-error";
import { useErrorSheetStore } from "@/shared/stores/error-sheet.store";

type SignInCredentials = {
  email: string;
  password: string;
};

const MOCK_CREDENTIALS: SignInCredentials = {
  email: "user@kambista.com",
  password: "kambista123",
};
const MOCK_UNHANDLED_ERROR_EMAIL = "error@kambista.com";

async function mockSignIn({ email, password }: SignInCredentials): Promise<User> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const normalizedEmail = email.toLowerCase();
  if (normalizedEmail === MOCK_UNHANDLED_ERROR_EMAIL) throw new ApiRequestError(SERVER_ERROR);

  const isValid = normalizedEmail === MOCK_CREDENTIALS.email && password === MOCK_CREDENTIALS.password;
  if (!isValid) {
    throw new ApiRequestError({
      success: false,
      data: {
        name: "INVALID_CREDENTIALS",
        title: "Credenciales incorrectas",
        message: "El correo o la contraseña no son correctos.",
      },
    });
  }

  return { id: "mock-id", email, profile: null, onboardingCompleted: false };
}

export function useSignIn() {
  const signIn = async (credentials: SignInCredentials): Promise<boolean> => {
    try {
      const user = await mockSignIn(credentials);
      useSessionStore.actions.signIn(user);
      return true;
    } catch (error) {
      useErrorSheetStore.actions.show(resolveApiError(error));
      return false;
    }
  };

  return { signIn };
}
