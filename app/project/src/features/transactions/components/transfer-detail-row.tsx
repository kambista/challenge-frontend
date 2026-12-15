import { setStringAsync } from "expo-clipboard";
import { Pressable, View } from "react-native";

import { Text } from "@/shared/components/base/text";
import { CopyIcon } from "@/shared/components/icons/copy-icon";

type TransferDetailRowProps = {
  label: string;
  value: string;
  copyValue?: string;
  copyable?: boolean;
};

export function TransferDetailRow({ label, value, copyValue, copyable }: TransferDetailRowProps) {
  return (
    <View className="gap-1">
      <Text className="text-xs font-semibold text-gray-60">{label}</Text>
      <View className="mx-1.5 flex-row items-center gap-[11px]">
        <Text selectable className="font-bold text-secondary">
          {value}
        </Text>
        {copyable && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Copiar ${label.toLowerCase()}`}
            hitSlop={8}
            onPress={() => setStringAsync(copyValue ?? value)}
          >
            <CopyIcon />
          </Pressable>
        )}
      </View>
    </View>
  );
}
