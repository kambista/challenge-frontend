import type { ComponentProps, ReactNode } from "react";
import { Pressable } from "react-native";

import { useSelect } from "@/shared/components/base/select/select-root";
import { Text } from "@/shared/components/base/text";
import { nw } from "@/shared/styles/nw";
import { cn } from "@/shared/utils/cn";

type SelectOptionState = { selected: boolean };

type SelectOptionProps = Omit<ComponentProps<typeof Pressable>, "children" | "onPress"> & {
  value: string;
  label?: string;
  children?: ReactNode | ((state: SelectOptionState) => ReactNode);
};

export function SelectOption({ value, label, children, className, ...rest }: SelectOptionProps) {
  const { value: selectedValue, select } = useSelect();
  const state: SelectOptionState = { selected: value === selectedValue };

  const content =
    typeof children === "function"
      ? children(state)
      : (children ?? <Text className={cn(nw`px-9 py-[5px]`, state.selected && nw`font-semibold`)}>{label}</Text>);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: state.selected }}
      {...rest}
      onPress={() => select(value)}
      className={className}
    >
      {content}
    </Pressable>
  );
}
