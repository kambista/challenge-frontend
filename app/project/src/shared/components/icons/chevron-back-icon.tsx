import { Path } from "react-native-svg";

import { createIcon } from "@/shared/components/icons/create-icon";

export const ChevronBackIcon = createIcon({
  name: "ChevronBackIcon",
  viewBox: "0 0 24 24",
  size: 24,
  color: "#060F26",
  children: (
    <>
      <Path d="M16 4L8 12L16 20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
    </>
  ),
});
