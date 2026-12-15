import { Pressable } from "react-native";

import { TextField, type TextFieldProps } from "@/shared/components/base/text-field";
import { EyeHideIcon } from "@/shared/components/icons/eye-hide-icon";
import { EyeShowIcon } from "@/shared/components/icons/eye-show-icon";
import { useBoolean } from "@/shared/hooks/use-boolean";

type PasswordFieldProps = Omit<TextFieldProps, "secureTextEntry" | "trailing"> & {
  visible?: boolean;
  onVisibleChange?: (visible: boolean) => void;
};

export function PasswordField({ visible: controlledVisible, onVisibleChange, ...rest }: PasswordFieldProps) {
  const ownVisible = useBoolean(false);
  const visible = controlledVisible ?? ownVisible.value;

  const toggleVisible = () => {
    if (controlledVisible === undefined) ownVisible.toggle();
    onVisibleChange?.(!visible);
  };

  return (
    <TextField
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete="password"
      textContentType="password"
      {...rest}
      secureTextEntry={!visible}
      trailing={
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          accessibilityState={{ selected: visible }}
          hitSlop={8}
          onPress={toggleVisible}
        >
          {visible ? <EyeHideIcon /> : <EyeShowIcon />}
        </Pressable>
      }
    />
  );
}
