import type { ComponentProps, ReactNode } from "react";
import { TextInput, View } from "react-native";

import { cn } from "@/shared/utils/cn";

export type TextFieldProps = ComponentProps<typeof TextInput> & {
  trailing?: ReactNode;
  invalid?: boolean;
  inputClassName?: string;
};

export function TextField({ trailing, className, inputClassName, style, invalid, ...rest }: TextFieldProps) {
  return (
    <View
      className={cn(
        "h-11 flex-row items-center gap-2 rounded-lg border border-gray-25 px-4",
        invalid && "border-red",
        className,
      )}
    >
      <TextInput
        textAlignVertical="center"
        autoCapitalize="none"
        {...rest}
        style={[{ includeFontPadding: false }, style]}
        className={cn("h-full flex-1 p-0 font-montserrat text-sm text-black placeholder:text-gray-40", inputClassName)}
      />
      {trailing}
    </View>
  );
}
