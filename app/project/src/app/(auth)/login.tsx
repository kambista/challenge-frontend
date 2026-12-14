import { useLoginForm } from "@/features/auth/hooks/use-login-form";
import { Button } from "@/shared/components/base/button";
import { Checkbox } from "@/shared/components/base/checkbox";
import { FormField } from "@/shared/components/base/form-field";
import { PasswordField } from "@/shared/components/base/password-field";
import { Text } from "@/shared/components/base/text";
import { TextField } from "@/shared/components/base/text-field";
import { Controller } from "react-hook-form";
import { Image, KeyboardAvoidingView, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const { control, onSubmit, canSubmit, submitError } = useLoginForm();

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top", "bottom"]}>
      <KeyboardAvoidingView behavior="padding" className="flex-1">
        <ScrollView
          contentContainerClassName="flex-grow px-6"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="mt-28 items-center">
            <Image source={require("@/assets/images/logo.png")} />
            <Text className="mt-10 text-xl font-bold text-black">Inicia sesión</Text>
          </View>
          <View className="mt-20 flex flex-col gap-5">
            <Controller
              control={control}
              name="email"
              render={({ field, fieldState }) => (
                <FormField label="Correo electrónico" error={fieldState.error?.message}>
                  <TextField
                    placeholder="Escribe tu correo"
                    keyboardType="email-address"
                    autoComplete="email"
                    textContentType="emailAddress"
                    invalid={!!fieldState.error?.message}
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                  />
                </FormField>
              )}
            />
            <Controller
              control={control}
              name="password"
              render={({ field, fieldState }) => (
                <FormField label="Contraseña" error={fieldState.error?.message}>
                  <PasswordField
                    placeholder="Escribe tu contraseña"
                    invalid={!!fieldState.error?.message}
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                    onSubmitEditing={onSubmit}
                  />
                </FormField>
              )}
            />
            <View className="flex flex-row justify-between">
              <Controller
                control={control}
                name="remember"
                render={({ field }) => (
                  <Checkbox checked={field.value} onCheckedChange={field.onChange} label="Recordarme" />
                )}
              />
              <Text className="text-xs font-medium text-gray-60 underline">¿Olvidaste tu contraseña?</Text>
            </View>
          </View>
          {submitError && <Text className="mt-6 text-center text-xs text-red">{submitError}</Text>}
          <Button title="inicia sesión" className="mt-[87px]" disabled={!canSubmit} onPress={onSubmit} />
          <Text className="mt-[26px] text-center text-gray-60">
            ¿No tienes cuenta? <Text className="text-gray-60 underline">Regístrate aquí</Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
