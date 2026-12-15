import { Pressable, TextInput, View } from "react-native";

import { Text } from "@/shared/components/base/text";
import { cn } from "@/shared/utils/cn";

type CouponFieldProps = {
  className?: string;
};

export function CouponField({ className }: CouponFieldProps) {
  return (
    <View
      className={cn("h-11 flex-row rounded-xl bg-white", className)}
      style={{ boxShadow: "0px 4px 4px 0px #00000040" }}
    >
      <TextInput
        placeholder="Ingresa el cupón"
        autoCapitalize="characters"
        style={{ includeFontPadding: false }}
        className="flex-1 rounded-l-xl border border-r-0 border-gray-30 p-0 text-center font-montserrat text-sm text-black"
        placeholderClassName="text-gray-40"
      />
      <Pressable
        accessibilityRole="button"
        className="justify-center rounded-r-xl border border-secondary bg-secondary px-3"
      >
        <Text className="text-xs font-semibold uppercase text-white">Aplicar</Text>
      </Pressable>
    </View>
  );
}
