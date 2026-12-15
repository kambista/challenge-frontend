import { cssInterop } from "nativewind";
import { TextInput } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import Svg from "react-native-svg";

// Íconos SVG: las clases de color de texto (text-primary, text-gray-60…) pasan a la prop `color`,
// que los paths usan a través de `currentColor`. El tamaño se controla con la prop `size` del ícono.
cssInterop(Svg, {
  className: { target: "style", nativeStyleToProp: { color: true } },
});

cssInterop(KeyboardAwareScrollView, {
  className: "style",
  contentContainerClassName: "contentContainerStyle",
});

// Re-registering TextInput replaces NativeWind's own mapping, so its className setup is repeated here.
// placeholderClassName keeps the placeholder color in its own attribute: next to the text color in className,
// Tailwind IntelliSense reports both as the same property.
cssInterop(TextInput, {
  className: { target: "style", nativeStyleToProp: { textAlign: true } },
  placeholderClassName: { target: false, nativeStyleToProp: { color: "placeholderTextColor" } },
});
