import { useSessionStore } from "@/entities/session/session.store";
import type { UserProfile } from "@/entities/user/types";

// TODO: temporal mock: swap with api.
async function mockUpdateProfile(profile: UserProfile): Promise<UserProfile> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return profile;
}

export function useUpdateProfile() {
  const updateProfile = async (profile: UserProfile) => {
    const savedProfile = await mockUpdateProfile(profile);
    useSessionStore.actions.updateProfile(savedProfile);
  };

  return { updateProfile };
}
