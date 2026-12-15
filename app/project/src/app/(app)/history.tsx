import { View } from "react-native";

import { Text } from "@/shared/components/base/text";

// TODO: placeholder so the tab exists; the screen is built later.
export default function HistoryScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-gray-10">
      <Text className="text-lg font-semibold text-secondary">Historial</Text>
    </View>
  );
}
