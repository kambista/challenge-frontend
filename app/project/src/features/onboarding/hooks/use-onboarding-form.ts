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
  const { isValid, isSubmitting, errors } = form.formState;

  const submit = form.handleSubmit(async ({ acceptedTerms, acceptedPrivacy, ...profile }) => {
    try {
      await updateProfile(profile);
    } catch {
      form.setError("root", { message: "No pudimos guardar tus datos. Inténtalo de nuevo." });
      return;
    }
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
    submitError: errors.root?.message,
  };
}
