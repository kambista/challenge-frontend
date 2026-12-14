import { router } from "expo-router";
import type { ReactNode } from "react";
import { BackHandler, Pressable, View } from "react-native";

import { Text } from "@/shared/components/base/text";
import { ChevronBackIcon } from "@/shared/components/icons/chevron-back-icon";
import { cn } from "@/shared/utils/cn";

type ScreenHeaderProps = {
  title: string;
  onBack?: () => void;
  hideBackAction?: boolean;
  trailingAction?: ReactNode;
  className?: string;
};

function defaultGoBack() {
  if (router.canGoBack()) {
    router.back();
    return;
  }
  // Android-only API: Matches Android's own back button on a first screen. iOS has no API to leave an app, so there it does nothing.
  BackHandler.exitApp();
}

export function ScreenHeader({ title, onBack, hideBackAction, trailingAction, className }: ScreenHeaderProps) {
  return (
    <View className={cn("h-9 flex-row items-center gap-4 px-6", className)}>
      <View className="min-w-6 flex-1 items-start">
        {!hideBackAction && (
          <Pressable
            className=""
            accessibilityRole="button"
            accessibilityLabel="Volver"
            hitSlop={8}
            onPress={onBack ?? defaultGoBack}
          >
            <ChevronBackIcon />
          </Pressable>
        )}
      </View>
      <Text numberOfLines={1} className="shrink text-center font-semibold text-secondary">
        {title}
      </Text>
      <View className="min-w-6 flex-1 items-end">{trailingAction}</View>
    </View>
  );
}
