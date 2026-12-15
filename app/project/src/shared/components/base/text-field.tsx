import type { ComponentProps, ReactNode } from "react";
import { TextInput, View } from "react-native";

import { fieldBoxClassName } from "@/shared/styles/field-box";
import { cn } from "@/shared/utils/cn";

export type TextFieldProps = ComponentProps<typeof TextInput> & {
  trailing?: ReactNode;
  invalid?: boolean;
  inputClassName?: string;
};

export function TextField({
  trailing,
  className,
  inputClassName,
  placeholderClassName,
  style,
  invalid,
  ...rest
}: TextFieldProps) {
  return (
    <View className={fieldBoxClassName({ invalid }, className)}>
      <TextInput
        textAlignVertical="center"
        autoCapitalize="none"
        {...rest}
        style={[{ includeFontPadding: false }, style]}
        className={cn("h-full flex-1 p-0 font-montserrat text-sm text-black", inputClassName)}
        placeholderClassName={cn("text-gray-40", placeholderClassName)}
      />
      {trailing}
    </View>
  );
}
