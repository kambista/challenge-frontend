import type { BottomTabBarProps } from "expo-router/js-tabs";
import { View } from "react-native";

import { Text } from "@/shared/components/base/text";
import { cn } from "@/shared/utils/cn";
import { PlatformPressable } from "expo-router/build/react-navigation/index.js";

export function TabBar({ state, descriptors, navigateToTab }: BottomTabBarProps) {
  return (
    <View role="tablist" className="pb-safe flex-row bg-white">
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const focused = index === state.index;

        return (
          <PlatformPressable
            key={route.key}
            role="tab"
            aria-selected={focused}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            android_ripple={{ borderless: false, alpha: 0.2 }}
            onPress={() => navigateToTab(route.key)}
            className="flex-1 items-center justify-center pt-[14px]"
          >
            {options.tabBarIcon?.({ focused, color: "", size: 24 })}
            <Text className={cn("mt-2 text-xs font-medium", focused ? "text-secondary" : "text-gray-60")}>
              {options.title ?? route.name}
            </Text>
          </PlatformPressable>
        );
      })}
    </View>
  );
}
