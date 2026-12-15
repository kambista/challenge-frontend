import { useSessionStore } from "@/entities/session/session.store";
import type { UserProfile } from "@/entities/user/types";
import { ApiRequestError, resolveApiError, SERVER_ERROR } from "@/shared/api/api-error";
import { useErrorSheetStore } from "@/shared/stores/error-sheet.store";

const MOCK_DUPLICATE_DNI = "12345678";
const MOCK_INVALID_PHONE = "999999999";
const MOCK_UNHANDLED_ERROR_DNI = "00000000";

async function mockUpdateProfile(profile: UserProfile): Promise<UserProfile> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const isDni = profile.documentType === "dni";
  if (isDni && profile.documentNumber === MOCK_UNHANDLED_ERROR_DNI) throw new ApiRequestError(SERVER_ERROR);

  if (isDni && profile.documentNumber === MOCK_DUPLICATE_DNI) {
    throw new ApiRequestError({
      success: false,
      data: {
        name: "DUPLICATE_DNI",
        title: "DNI en uso",
        message: "El número de documento registrado ya está en uso.",
      },
    });
  }

  if (profile.phone === MOCK_INVALID_PHONE) {
    throw new ApiRequestError({
      success: false,
      data: {
        name: "INVALID_PHONE",
        title: "Celular en uso",
        message: "El número de celular registrado ya está en uso.",
      },
    });
  }

  return profile;
}

export function useUpdateProfile() {
  /** Shows any failure in the error sheet, so callers only need to know whether it worked. */
  const updateProfile = async (profile: UserProfile): Promise<boolean> => {
    try {
      const savedProfile = await mockUpdateProfile(profile);
      useSessionStore.actions.updateProfile(savedProfile);
      return true;
    } catch (error) {
      useErrorSheetStore.actions.show(resolveApiError(error));
      return false;
    }
  };

  return { updateProfile };
}
