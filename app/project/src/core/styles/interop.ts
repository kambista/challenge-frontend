import { cssInterop } from "nativewind";
import Svg from "react-native-svg";

// Íconos SVG: las clases de color de texto (text-primary, text-gray-60…) pasan a la prop `color`,
// que los paths usan a través de `currentColor`. El tamaño se controla con la prop `size` del ícono.
cssInterop(Svg, {
  className: { target: "style", nativeStyleToProp: { color: true } },
});
