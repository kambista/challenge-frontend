import type { ReactNode } from "react";
import { View } from "react-native";

import { BottomSheet } from "@/shared/components/base/bottom-sheet";
import { Text } from "@/shared/components/base/text";
import { nw } from "@/shared/styles/nw";
import { cn } from "@/shared/utils/cn";

type SelectHeaderProps = {
  className?: string;
  labelClassName?: string;
  children: ReactNode;
};

export function SelectHeader({ className, labelClassName, children }: SelectHeaderProps) {
  return (
    <BottomSheet.DragArea>
      <View className={cn(nw`h-14 px-4`, className)}>
        <View className="flex flex-1 justify-center border-b border-gray-30">
          <Text numberOfLines={1} className={cn(nw`px-5 text-sm font-semibold text-secondary`, labelClassName)}>
            {children}
          </Text>
        </View>
      </View>
    </BottomSheet.DragArea>
  );
}
