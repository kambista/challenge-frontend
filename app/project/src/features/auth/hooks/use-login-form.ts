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
  const { isValid, isSubmitting, errors } = form.formState;

  const submit = form.handleSubmit(async ({ email, password }) => {
    try {
      await signIn({ email, password });
    } catch {
      form.setError("root", { message: "Correo o contraseña incorrectos." });
    }
  });

  const onSubmit = () => {
    void submit();
  };

  return {
    control: form.control,
    onSubmit,
    isSubmitting,
    canSubmit: isValid && !isSubmitting,
    submitError: errors.root?.message,
  };
}
