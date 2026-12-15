import { getDocumentAsync } from "expo-document-picker";
import type { ReactNode } from "react";
import { Pressable } from "react-native";

import { Text } from "@/shared/components/base/text";
import { fieldBoxClassName } from "@/shared/styles/field-box";
import type { PickedFile } from "@/shared/types/file";
import { cn } from "@/shared/utils/cn";

type FileFieldProps = {
  value: PickedFile | null;
  onValueChange: (file: PickedFile) => void;
  /** Runs when the picker closes, picked or not, so a form can mark the field as touched. */
  onPickerClose?: () => void;
  /** MIME types the picker offers; wildcards such as "image/*" work. */
  mimeTypes?: string[];
  placeholder?: string;
  trailing?: ReactNode;
  invalid?: boolean;
  disabled?: boolean;
  className?: string;
};

export function FileField({
  value,
  onValueChange,
  onPickerClose,
  mimeTypes,
  placeholder,
  trailing,
  invalid,
  disabled,
  className,
}: FileFieldProps) {
  const pick = async () => {
    const picked = await getDocumentAsync({ type: mimeTypes });
    onPickerClose?.();
    if (picked.canceled) return;

    const { name, uri, size, mimeType } = picked.assets[0];
    onValueChange({ name, uri, size: size ?? 0, mimeType: mimeType ?? "" });
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={value ? `Archivo: ${value.name}` : placeholder}
      accessibilityHint="Abre el selector de archivos"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={pick}
      className={fieldBoxClassName({ invalid, disabled }, className)}
    >
      <Text numberOfLines={1} ellipsizeMode="middle" className={cn("flex-1", !value && "text-gray-40")}>
        {value?.name ?? placeholder}
      </Text>
      {trailing}
    </Pressable>
  );
}
