import type { ReactNode } from "react";
import Svg, { type SvgProps } from "react-native-svg";

export type IconProps = Omit<SvgProps, "width" | "height"> & {
  /** Ancho y alto en px. El dibujo se centra dentro sin deformarse. */
  size?: number;
};

type IconDefinition = {
  name: string;
  viewBox: string;
  /** Tamaño por defecto: el lado mayor del marco en Figma. */
  size: number;
  /** Color por defecto (el de Figma). Se sobrescribe con `color` o con una clase `text-*`. */
  color: string;
  children: ReactNode;
};

/**
 * Crea un ícono a partir de los paths exportados de Figma. Los paths usan `currentColor`,
 * así que el color sale de la prop `color` o de una clase de texto: `<EyeShowIcon className="text-primary" />`.
 */
export function createIcon({ name, viewBox, size: defaultSize, color: defaultColor, children }: IconDefinition) {
  function Icon({ size = defaultSize, color = defaultColor, ...rest }: IconProps) {
    return (
      <Svg width={size} height={size} viewBox={viewBox} fill="none" color={color} {...rest}>
        {children}
      </Svg>
    );
  }

  Icon.displayName = name;
  return Icon;
}
