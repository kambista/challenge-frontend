import type { ComponentProps } from "react";
import { Text as RNText } from "react-native";

import { cn } from "@/shared/utils/cn";

type TextProps = ComponentProps<typeof RNText>;

export function Text({ className, ...rest }: TextProps) {
  return <RNText className={cn("font-montserrat text-sm text-black", className)} {...rest} />;
}
