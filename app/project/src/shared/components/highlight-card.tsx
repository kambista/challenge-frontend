import type { PropsWithChildren, ReactNode } from "react";
import { View } from "react-native";

import { Text } from "@/shared/components/base/text";
import { InfoIcon } from "@/shared/components/icons/info-icon";
import { nw } from "@/shared/styles/nw";
import { cn } from "@/shared/utils/cn";
import { HelpCircleIcon } from "./icons/help-circle-icon";

type HighlightCardVariant = "info" | "warning";

type HighlightCardProps = {
  variant: HighlightCardVariant;
};

export function HighlightCard({ variant, children }: PropsWithChildren<HighlightCardProps>) {
  const icon = VARIANT_ICONS[variant];

  const variantCn = variantColorsCn(variant);

  return (
    <View className={cn(nw`flex-row items-center gap-3 rounded-lg p-3`, variantCn.surface)}>
      {icon}
      <Text className={cn(nw`shrink text-justify text-xs`, variantCn.fill)}>{children}</Text>
    </View>
  );
}

const VARIANT_ICONS: Record<HighlightCardVariant, ReactNode> = {
  info: <InfoIcon className="text-blue-dark" size={20} />,
  warning: <HelpCircleIcon className="text-brown-dark" size={16} />,
};

function variantColorsCn(variant: HighlightCardVariant) {
  switch (variant) {
    case "info":
      return {
        surface: nw`bg-blue-lighter`,
        fill: nw`text-blue-dark`,
      };
    case "warning":
      return {
        surface: nw`bg-brown-lighter`,
        fill: nw`text-brown-dark`,
      };
  }
}
