import { Linking, Pressable, View } from "react-native";

import { BottomSheet } from "@/shared/components/base/bottom-sheet";
import { Button } from "@/shared/components/base/button";
import { Text } from "@/shared/components/base/text";
import { useErrorSheetStore } from "@/shared/stores/error-sheet.store";

const SUPPORT_WHATSAPP_URL = "https://wa.me/51999999999";

function contactSupport() {
  useErrorSheetStore.actions.dismiss();
  void Linking.openURL(SUPPORT_WHATSAPP_URL);
}

export function GlobalErrorSheet() {
  const error = useErrorSheetStore((state) => state.error);
  const visible = useErrorSheetStore((state) => state.visible);
  const { dismiss } = useErrorSheetStore.actions;

  if (!error) return null;

  return (
    <BottomSheet visible={visible} onClose={dismiss}>
      <BottomSheet.DragArea>
        <View className="items-center p-6 pb-0">
          <Text className="p-1 text-center text-xl font-semibold text-secondary">{error.data.title}</Text>
        </View>
      </BottomSheet.DragArea>

      <View className="items-center px-6 pb-[52px]">
        <Text className="mt-3 text-center text-base text-secondary">{error.data.message}</Text>
        <Button title="Aceptar" variant="secondary" className="mt-6 self-stretch" onPress={dismiss} />
        <View className="mt-4 flex-row items-center">
          <Text className="text-sm text-secondary">¿Problemas? </Text>
          <Pressable accessibilityRole="link" hitSlop={8} onPress={contactSupport}>
            <Text className="text-base text-secondary underline">Contacta a soporte</Text>
          </Pressable>
        </View>
      </View>
    </BottomSheet>
  );
}
