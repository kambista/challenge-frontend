import { Pressable, View } from "react-native";

import { Text } from "@/shared/components/base/text";
import { nw } from "@/shared/styles/nw";
import { cn } from "@/shared/utils/cn";

type SegmentedControlOption<T extends string> = {
  label: string;
  value: T;
};

type SegmentedControlProps<T extends string> = {
  options: readonly SegmentedControlOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  className?: string;
};

export function SegmentedControl<T extends string>({
  options,
  value,
  onValueChange,
  className,
}: SegmentedControlProps<T>) {
  return (
    <View accessibilityRole="radiogroup" className={cn(nw`flex-row gap-6`, className)}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            onPress={() => onValueChange(option.value)}
            className={cn(
              nw`h-10 flex-1 items-center justify-center rounded-lg border border-secondary`,
              selected && nw`bg-secondary`,
            )}
          >
            <Text className={cn(nw`text-xs font-medium uppercase`, selected ? nw`text-white` : nw`text-secondary`)}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
