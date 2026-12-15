import type { PropsWithChildren } from "react";
import { useWindowDimensions, View } from "react-native";

import { BottomSheet } from "@/shared/components/base/bottom-sheet";
import { useSelect } from "@/shared/components/base/select/select-root";

type SelectSheetProps = PropsWithChildren<{
  onClosed?: () => void;
}>;

export function SelectSheet({ onClosed, children }: SelectSheetProps) {
  const { isOpen, close } = useSelect();
  const { height } = useWindowDimensions();

  return (
    <BottomSheet visible={isOpen} onClose={close} onClosed={onClosed}>
      <View style={{ maxHeight: height * 0.6 }}>{children}</View>
    </BottomSheet>
  );
}
