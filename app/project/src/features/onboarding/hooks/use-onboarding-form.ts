import { yupResolver } from "@hookform/resolvers/yup";
import { router } from "expo-router";
import { useForm } from "react-hook-form";

import { useUpdateProfile } from "@/features/onboarding/hooks/use-update-profile";
import { type OnboardingFormValues, onboardingSchema } from "@/features/onboarding/schemas/onboarding.schema";
import { defaultFormConfig } from "@/shared/config/form";

const defaultValues: OnboardingFormValues = {
  fullName: "",
  documentType: "",
  documentNumber: "",
  phone: "",
  birthDate: "",
  previousExchangePlace: "",
  acceptedTerms: false,
  acceptedPrivacy: false,
};

export function useOnboardingForm() {
  const { updateProfile } = useUpdateProfile();
  const form = useForm<OnboardingFormValues>({
    resolver: yupResolver(onboardingSchema),
    defaultValues,
    ...defaultFormConfig,
  });
  const { isValid, isSubmitting } = form.formState;

  const submit = form.handleSubmit(async ({ acceptedTerms, acceptedPrivacy, ...profile }) => {
    const saved = await updateProfile(profile);
    if (!saved) return;

    // Replaces the form so going back cannot resubmit a profile that is already saved.
    router.replace("/onboarding/success");
  });

  const onSubmit = () => {
    submit();
  };

  return {
    control: form.control,
    onSubmit,
    isSubmitting,
    canSubmit: isValid && !isSubmitting,
  };
}
