import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

import { useSignIn } from "@/features/auth/hooks/use-sign-in";
import { type LoginFormValues, loginSchema } from "@/features/auth/schemas/login.schema";
import { defaultFormConfig } from "@/shared/config/form";

const defaultValues: LoginFormValues = { email: "", password: "", remember: false };

export function useLoginForm() {
  const { signIn } = useSignIn();
  const form = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    defaultValues,
    ...defaultFormConfig,
  });
  const { isValid, isSubmitting } = form.formState;

  const submit = form.handleSubmit(async ({ email, password }) => {
    await signIn({ email, password });
  });

  const onSubmit = () => {
    void submit();
  };

  return {
    control: form.control,
    onSubmit,
    isSubmitting,
    canSubmit: isValid && !isSubmitting,
  };
}
