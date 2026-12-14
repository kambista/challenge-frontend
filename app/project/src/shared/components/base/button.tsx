import type { ComponentProps } from "react";
import { Pressable } from "react-native";

import { Text } from "@/shared/components/base/text";
import { nw } from "@/shared/styles/nw";
import { cn } from "@/shared/utils/cn";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  title: string;
  variant?: ButtonVariant;
};

function variantCn(variant: ButtonVariant) {
  switch (variant) {
    case "primary":
      return {
        surface: nw`bg-primary disabled:bg-primary-ultra-light`,
        label: nw`color-secondary disabled:color-gray-60`,
      };
    case "secondary":
      return {
        surface: nw`bg-secondary disabled:opacity-50`,
        label: nw`color-white`,
      };
  }
}

export function Button({ title, variant = "primary", disabled, className, ...rest }: ButtonProps) {
  const variantClassNames = variantCn(variant);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      {...rest}
      className={cn(nw`flex h-[52px] items-center justify-center rounded-lg`, variantClassNames.surface, className)}
    >
      <Text disabled={disabled} className={cn(nw`text-sm font-medium uppercase`, variantClassNames.label)}>
        {title}
      </Text>
    </Pressable>
  );
}
