import { Path } from "react-native-svg";

import { createIcon } from "@/shared/components/icons/create-icon";

export const ChevronDownIcon = createIcon({
  name: "ChevronDownIcon",
  viewBox: "0 0 20 20",
  size: 20,
  color: "#686868",
  children: (
    <>
      <Path d="M4 7L10 13L16 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor" />
    </>
  ),
});
