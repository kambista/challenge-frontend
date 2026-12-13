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
      className={cn(
        "flex h-[52px] items-center justify-center rounded-lg bg-primary disabled:bg-primary-ultra-light",
        className,
      )}
    >
      <Text disabled={disabled} className="text-sm font-medium uppercase color-secondary disabled:color-gray-60">
        {title}
      </Text>
    </Pressable>
  );
}
