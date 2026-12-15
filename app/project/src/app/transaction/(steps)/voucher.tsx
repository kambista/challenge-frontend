import type { ReactNode } from "react";
import { Controller } from "react-hook-form";
import { Image, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useVoucherForm } from "@/features/transactions/hooks/use-voucher-form";
import { VOUCHER_FILE_TYPES } from "@/features/transactions/schemas/voucher.schema";
import { Button } from "@/shared/components/base/button";
import { FileField } from "@/shared/components/base/file-field";
import { Text } from "@/shared/components/base/text";
import { UploadPictureIcon } from "@/shared/components/icons/upload-picture-icon";
import { nw } from "@/shared/styles/nw";

export default function VoucherScreen() {
  const { control, onSubmit, canSubmit, isSubmitting } = useVoucherForm();

  return (
    <SafeAreaView className="flex-1 bg-gray-10" edges={["bottom"]}>
      <ScrollView contentContainerClassName={nw`flex-grow px-[28px] py-6`} showsVerticalScrollIndicator={false}>
        <View className="rounded-lg bg-white p-5 pb-[30px] pt-6">
          <Image source={require("@/assets/images/voucher.png")} className="self-center" />

          <Text className="mt-4 px-1.5 text-base text-secondary">
            Adjunta la constancia de tu transferencia para poder verificar tu operación.
          </Text>

          <View className="mt-4 rounded-lg border border-gray-25 p-4">
            <Text className="text-secondary">Sube el archivo de tu constancia</Text>
            <Controller
              control={control}
              name="voucher"
              render={({ field, fieldState }) => (
                <>
                  <FileField
                    placeholder="Selecciona archivo"
                    mimeTypes={VOUCHER_FILE_TYPES}
                    value={field.value ?? null}
                    onValueChange={field.onChange}
                    onPickerClose={field.onBlur}
                    invalid={!!fieldState.error?.message}
                    disabled={isSubmitting}
                    className="mt-3"
                    trailing={<UploadPictureIcon size={24} />}
                  />
                  {fieldState.error?.message && (
                    <Text className="mt-1 text-xs font-semibold color-red">{fieldState.error.message}</Text>
                  )}
                </>
              )}
            />
            <Text className="mt-2 text-xs text-gray-60">*Tamaño máximo permitido del archivo 10 Mb</Text>
          </View>

          <View className="mt-4 gap-1">
            <Text className="text-secondary">Recuerda:</Text>
            <Bullet>
              El voucher enviado debe tener el{" "}
              <Text className={highlightCn}>monto, datos del beneficiario, fecha y hora.</Text>
            </Bullet>
            <Bullet>El voucher debe ser legible</Bullet>
            <Bullet>
              Archivos permitidos <Text className={highlightCn}>imágenes, word y PDF</Text>
            </Bullet>
          </View>
        </View>

        <View className="pt-8">
          <Button title={isSubmitting ? "Enviando…" : "Enviar constancia"} disabled={!canSubmit} onPress={onSubmit} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <View className="flex-row gap-2 pl-2">
      <Text className="text-gray-60">•</Text>
      <Text className="shrink text-gray-60">{children}</Text>
    </View>
  );
}

const highlightCn = nw`font-bold text-gray-60`;
