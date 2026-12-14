import { Controller, useFormState } from "react-hook-form";
import { KeyboardAvoidingView, Pressable, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BANKS } from "@/entities/bank/mocks";
import { DOCUMENT_TYPE_OPTIONS } from "@/entities/document/mocks";
import { useSessionStore } from "@/entities/session/session.store";
import { userRules } from "@/entities/user/rules";
import { useOnboardingForm } from "@/features/onboarding/hooks/use-onboarding-form";
import { Button } from "@/shared/components/base/button";
import { Checkbox } from "@/shared/components/base/checkbox";
import { DateField } from "@/shared/components/base/date-field";
import { FormField } from "@/shared/components/base/form-field";
import { Text } from "@/shared/components/base/text";
import { TextField } from "@/shared/components/base/text-field";
import { HighlightCard } from "@/shared/components/highlight-card";
import { LogoutIcon } from "@/shared/components/icons/logout-icon";
import { ListSelect } from "@/shared/components/list-select";
import { ScreenHeader } from "@/shared/components/screen-header";
import { nw } from "@/shared/styles/nw";

const BANK_OPTIONS = BANKS.map((bank) => ({ label: bank.name, value: bank.id }));

const onlyDigits = (text: string) => text.replace(/\D/g, "");

export default function OnboardingScreen() {
  const { control, onSubmit, canSubmit } = useOnboardingForm();
  const { errors: documentErrors } = useFormState({ control, name: ["documentType", "documentNumber"] });

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top", "bottom"]}>
      <ScreenHeader
        title="Completa tus datos"
        trailingAction={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cerrar sesión"
            hitSlop={8}
            onPress={useSessionStore.actions.signOut}
          >
            <LogoutIcon />
          </Pressable>
        }
      />

      <KeyboardAvoidingView behavior="padding" className="flex-1">
        <ScrollView
          contentContainerClassName={nw`flex-grow px-6 pb-8`}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text className="mt-11 px-[30.5px] text-center text-base font-medium text-secondary">
            Completa tus datos{" "}
            <Text className="text-base font-bold text-secondary">como figuran en tu documento de identidad</Text>
          </Text>

          <View className="mt-8 gap-4">
            <Controller
              control={control}
              name="fullName"
              render={({ field, fieldState }) => (
                <FormField label="Nombres completos" error={fieldState.error?.message}>
                  <TextField
                    placeholder="Escribe tus nombres y apellidos"
                    autoCapitalize="words"
                    autoComplete="name"
                    invalid={!!fieldState.error?.message}
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                  />
                </FormField>
              )}
            />

            <FormField
              label="Documento"
              error={documentErrors.documentType?.message ?? documentErrors.documentNumber?.message}
            >
              <View className="flex-row gap-2">
                <Controller
                  control={control}
                  name="documentType"
                  render={({ field, fieldState }) => (
                    <ListSelect
                      title="Tipo de documento"
                      placeholder="Tipo"
                      options={DOCUMENT_TYPE_OPTIONS}
                      value={field.value || null}
                      onValueChange={field.onChange}
                      onOpenChange={(open) => !open && field.onBlur()}
                      invalid={!!fieldState.error?.message}
                      className="w-[136px]"
                    />
                  )}
                />
                <Controller
                  control={control}
                  name="documentNumber"
                  render={({ field, fieldState }) => (
                    <TextField
                      placeholder="N° de documento"
                      keyboardType="number-pad"
                      className="flex-1"
                      invalid={!!fieldState.error?.message}
                      value={field.value}
                      onChangeText={field.onChange}
                      onBlur={field.onBlur}
                    />
                  )}
                />
              </View>
            </FormField>

            <HighlightCard variant="info">
              Tu documento de identidad debe coincidir con tus datos para evitar inconvenientes al momento de hacer una
              primera operación
            </HighlightCard>

            <View className="flex-row gap-2">
              <Controller
                control={control}
                name="phone"
                render={({ field, fieldState }) => (
                  <FormField label="Celular" error={fieldState.error?.message} className="w-44">
                    <TextField
                      placeholder="N° de celular"
                      keyboardType="phone-pad"
                      autoComplete="tel"
                      maxLength={9}
                      invalid={!!fieldState.error?.message}
                      value={field.value}
                      onChangeText={(text) => field.onChange(onlyDigits(text))}
                      onBlur={field.onBlur}
                    />
                  </FormField>
                )}
              />
              <Controller
                control={control}
                name="birthDate"
                render={({ field, fieldState }) => (
                  <FormField label="Fecha de nacimiento" error={fieldState.error?.message} className="flex-1">
                    <DateField
                      placeholder="DD/MM/AAAA"
                      maximumDate={userRules.latestBirthDate()}
                      invalid={!!fieldState.error?.message}
                      value={field.value}
                      onValueChange={field.onChange}
                      onClose={field.onBlur}
                    />
                  </FormField>
                )}
              />
            </View>

            <Controller
              control={control}
              name="previousExchangePlace"
              render={({ field }) => (
                <FormField label="¿Dónde cambiabas antes? (Opcional)">
                  <ListSelect
                    title="¿Dónde cambiabas antes?"
                    placeholder="Último lugar de cambio"
                    options={BANK_OPTIONS}
                    value={field.value || null}
                    onValueChange={field.onChange}
                    onOpenChange={(open) => !open && field.onBlur()}
                  />
                </FormField>
              )}
            />

            <View className="gap-2">
              <Controller
                control={control}
                name="acceptedTerms"
                render={({ field }) => (
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    label={
                      <Text className={consentLabelCn}>
                        He leído y acepto los <Text className={consentLabelHighlightCn}>Términos y condiciones</Text>
                      </Text>
                    }
                  />
                )}
              />
              <Controller
                control={control}
                name="acceptedPrivacy"
                render={({ field }) => (
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    label={
                      <Text className={consentLabelCn}>
                        Acepto de manera expresa e informada la{" "}
                        <Text className={consentLabelHighlightCn}>
                          Política de Tratamiento de datos personales de Kambista
                        </Text>
                      </Text>
                    }
                  />
                )}
              />
            </View>
          </View>
          <Button title="Registrarme" className="mt-10" disabled={!canSubmit} onPress={onSubmit} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const consentLabelCn = nw`text-xs font-medium color-secondary`;
const consentLabelHighlightCn = nw`text-xs font-bold underline color-secondary`;
