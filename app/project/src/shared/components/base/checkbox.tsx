import type { ComponentProps } from "react";
import { Pressable, View } from "react-native";

import { Text } from "@/shared/components/base/text";
import { CheckIcon } from "@/shared/components/icons/check-icon";
import { cn } from "@/shared/utils/cn";

type CheckboxProps = Omit<ComponentProps<typeof Pressable>, "children" | "onPress"> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
};

export function Checkbox({ checked, onCheckedChange, label, disabled, className, ...rest }: CheckboxProps) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled }}
      accessibilityLabel={label}
      disabled={disabled}
      onPress={() => onCheckedChange(!checked)}
      hitSlop={8}
      className={cn("flex-row items-center gap-2", disabled && "opacity-50", className)}
      {...rest}
    >
      <View
        className={cn(
          "h-4 w-4 items-center justify-center rounded-[4px]",
          checked ? "bg-secondary" : "border border-gray-40",
        )}
      >
        {checked && <CheckIcon size={16} className="text-white" />}
      </View>
      {label && <Text className="text-xs font-medium text-gray-60">{label}</Text>}
    </Pressable>
  );
}
