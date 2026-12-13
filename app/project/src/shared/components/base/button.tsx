import type { ComponentProps } from "react";
import { Pressable } from "react-native";

import { Text } from "@/shared/components/base/text";
import { cn } from "@/shared/utils/cn";

type ButtonProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  title: string;
};

export function Button({ title, disabled, className, ...rest }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      {...rest}
      className={cn("flex h-[52px] items-center justify-center rounded-lg bg-primary color-black", className)}
    >
      <Text className="text-sm font-medium uppercase">{title}</Text>
    </Pressable>
  );
}
