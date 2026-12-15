import { Path } from "react-native-svg";

import { createIcon } from "@/shared/components/icons/create-icon";

export const HelpCircleIcon = createIcon({
  name: "HelpCircleIcon",
  viewBox: "0 0 20 20",
  size: 20,
  color: "#7B3F0A",
  children: (
    <>
      <Path
        d="M18.3334 9.99984C18.3334 14.6022 14.6024 18.3332 10 18.3332C5.39765 18.3332 1.66669 14.6022 1.66669 9.99984C1.66669 5.39746 5.39765 1.6665 10 1.6665C14.6024 1.6665 18.3334 5.39746 18.3334 9.99984Z"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <Path
        d="M8.792 13.848L9.08 8.376H10.268L10.568 13.848H8.792ZM9.68 7.368C9.4 7.368 9.168 7.28 8.984 7.104C8.8 6.92 8.708 6.704 8.708 6.456C8.708 6.192 8.8 5.972 8.984 5.796C9.168 5.612 9.4 5.52 9.68 5.52C9.96 5.52 10.188 5.612 10.364 5.796C10.54 5.972 10.628 6.192 10.628 6.456C10.628 6.704 10.54 6.92 10.364 7.104C10.188 7.28 9.96 7.368 9.68 7.368Z"
        fill="currentColor"
      />
    </>
  ),
});
