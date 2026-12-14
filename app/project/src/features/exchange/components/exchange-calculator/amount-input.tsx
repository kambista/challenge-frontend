import { useState } from "react";
import { TextInput } from "react-native";

import { getAmountMaxLength } from "@/shared/utils/number";

type AmountInputProps = {
  value: string;
  onChangeText: (text: string) => void;
};

export function AmountInput({ value, onChangeText }: AmountInputProps) {
  const [cursor, setCursor] = useState(value.length);

  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      onSelectionChange={(event) => setCursor(event.nativeEvent.selection.start)}
      maxLength={getAmountMaxLength(value, cursor)}
      placeholder="0.00"
      keyboardType="decimal-pad"
      style={{ includeFontPadding: false }}
      className="p-0 font-montserrat text-xl font-bold text-secondary"
      placeholderClassName="text-secondary-lighter"
    />
  );
}
