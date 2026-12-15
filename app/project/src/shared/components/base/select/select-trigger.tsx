import type { ComponentProps } from "react";
import { Pressable } from "react-native";

import { useSelect } from "@/shared/components/base/select/select-root";
import { Text } from "@/shared/components/base/text";
import { ChevronDownIcon } from "@/shared/components/icons/chevron-down-icon";
import { fieldBoxClassName } from "@/shared/styles/field-box";
import { cn } from "@/shared/utils/cn";

export type SelectTriggerProps = Omit<ComponentProps<typeof Pressable>, "children" | "onPress"> & {
  label?: string;
  placeholder?: string;
  invalid?: boolean;
};

export function SelectTrigger({ label, placeholder, invalid, disabled, className, ...rest }: SelectTriggerProps) {
  const { isOpen, open } = useSelect();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled, expanded: isOpen }}
      disabled={disabled}
      {...rest}
      onPress={open}
      className={fieldBoxClassName({ invalid, disabled: !!disabled }, className)}
    >
      <Text numberOfLines={1} className={cn("flex-1", !label && "text-gray-40")}>
        {label ?? placeholder}
      </Text>
      <ChevronDownIcon />
    </Pressable>
  );
}
