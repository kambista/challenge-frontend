import type { ReactNode } from "react";
import { View } from "react-native";
import Animated, { FadeInDown, FadeOutUp, LayoutAnimationConfig } from "react-native-reanimated";

import { Text } from "@/shared/components/base/text";
import { ChevronDownIcon } from "@/shared/components/icons/chevron-down-icon";

const CURRENCY_SWAP_DURATION_MS = 300;

type AmountRowProps = {
  label: string;
  currency: string;
  children: ReactNode;
};

export function AmountRow({ label, currency, children }: AmountRowProps) {
  return (
    <View className="h-[70px] flex-row overflow-hidden rounded-lg">
      <View className="flex-1 bg-gray-25 px-5 py-2.5">
        <Text className="mb-[3px] text-sm font-medium text-secondary">{label}</Text>
        <View className="px-[7px]">{children}</View>
      </View>
      <View className="w-[112px] flex-row items-center justify-end gap-0.5 overflow-hidden bg-secondary px-4">
        <LayoutAnimationConfig skipEntering>
          <Animated.View
            key={currency}
            entering={FadeInDown.duration(CURRENCY_SWAP_DURATION_MS)}
            exiting={FadeOutUp.duration(CURRENCY_SWAP_DURATION_MS)}
          >
            <Text className="text-base font-black text-white">{currency}</Text>
          </Animated.View>
        </LayoutAnimationConfig>
        <ChevronDownIcon size={14} className="text-white" />
      </View>
    </View>
  );
}
