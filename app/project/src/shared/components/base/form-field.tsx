import { cn } from "@/shared/utils/cn";
import { PropsWithChildren } from "react";
import { View } from "react-native";

import { Text } from "@/shared/components/base/text";

interface FormFieldProps {
  label: string;
  error?: string;
  className?: string;
}

export function FormField(props: PropsWithChildren<FormFieldProps>) {
  return (
    <View className={cn("flex flex-col", props.className)}>
      <Text className="mb-2 font-medium text-gray-60">{props.label}</Text>
      {props.children}
      {props.error && <Text className="mt-1 text-xs font-semibold color-red">{props.error}</Text>}
    </View>
  );
}
