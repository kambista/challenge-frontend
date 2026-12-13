import { Path } from "react-native-svg";

import { createIcon } from "@/shared/components/icons/create-icon";

/** Check del checkbox (Figma: checkboxes). El viewBox recorta al cuadro de 16×16 del checkbox. */
export const CheckIcon = createIcon({
  name: "CheckIcon",
  viewBox: "2 2 16 16",
  size: 16,
  color: "#FFFFFF",
  children: (
    <Path
      d="M8.33333 13.6667L5 10.3333L6.16667 9.16667L8.33333 11.3333L13.8333 5.83333L15 7L8.33333 13.6667Z"
      fill="currentColor"
    />
  ),
});
