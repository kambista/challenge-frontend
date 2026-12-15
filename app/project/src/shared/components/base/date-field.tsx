import { DateTimePicker } from "@expo/ui/community/datetime-picker";
import { Pressable } from "react-native";

import { Text } from "@/shared/components/base/text";
import { useBoolean } from "@/shared/hooks/use-boolean";
import { fieldBoxClassName } from "@/shared/styles/field-box";
import { cn } from "@/shared/utils/cn";
import { formatDate, parseDate } from "@/shared/utils/date";

type DateFieldProps = {
  /** In DD/MM/AAAA format */
  value: string;
  onValueChange: (value: string) => void;
  onClose?: () => void;
  placeholder?: string;
  minimumDate?: Date;
  maximumDate?: Date;
  invalid?: boolean;
  disabled?: boolean;
};

export function DateField({
  value,
  onValueChange,
  onClose,
  placeholder,
  minimumDate,
  maximumDate,
  invalid,
  disabled,
}: DateFieldProps) {
  const pickerMounted = useBoolean();

  const closePicker = () => {
    pickerMounted.setFalse();
    onClose?.();
  };

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: !!disabled, expanded: pickerMounted.value }}
        disabled={disabled}
        onPress={pickerMounted.setTrue}
        className={fieldBoxClassName({ invalid, disabled: !!disabled })}
      >
        <Text numberOfLines={1} className={cn("flex-1", !value && "text-gray-40")}>
          {value || placeholder}
        </Text>
      </Pressable>
      {/* On Android the picker is a dialog that opens on mount, so it is mounted only while picking. */}
      {pickerMounted.value && (
        <DateTimePicker
          presentation="dialog"
          value={parseDate(value) ?? maximumDate ?? new Date()}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          positiveButton={{ label: "Aceptar" }}
          negativeButton={{ label: "Cancelar" }}
          onValueChange={(_event, date) => {
            onValueChange(formatDate(date));
            closePicker();
          }}
          onDismiss={closePicker}
        />
      )}
    </>
  );
}
