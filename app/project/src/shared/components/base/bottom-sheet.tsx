import { createContext, type ReactNode, useContext, useEffect } from "react";
import { Modal, Pressable, StyleSheet, useWindowDimensions } from "react-native";
import { GestureDetector, GestureHandlerRootView, type PanGesture, usePanGesture } from "react-native-gesture-handler";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

import { useBoolean } from "@/shared/hooks/use-boolean";
import { cn } from "@/shared/utils/cn";

const ANIMATION_MS = 250;
const CLOSE_DISTANCE_RATIO = 0.3;
const CLOSE_VELOCITY = 800;

const DragGestureContext = createContext<PanGesture | null>(null);

type BottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  className?: string;
  children: ReactNode;
};

function BottomSheetRoot({ visible, onClose, className, children }: BottomSheetProps) {
  const { height: windowHeight } = useWindowDimensions();
  const { value: mounted, setTrue: mount, setFalse: unmount } = useBoolean(visible);

  const translateY = useSharedValue(windowHeight);
  const sheetHeight = useSharedValue(windowHeight);

  if (visible && !mounted) mount();

  useEffect(() => {
    if (visible) {
      translateY.set(withTiming(0, { duration: ANIMATION_MS }));
      return;
    }
    translateY.set(
      withTiming(sheetHeight.get(), { duration: ANIMATION_MS }, (finished) => {
        if (finished) scheduleOnRN(unmount);
      }),
    );
  }, [visible, translateY, sheetHeight, unmount]);

  const dragGesture = usePanGesture({
    activeOffsetY: 10,
    onUpdate: (event) => {
      translateY.set(Math.max(0, event.translationY));
    },
    onDeactivate: (event) => {
      const shouldClose =
        event.translationY > sheetHeight.get() * CLOSE_DISTANCE_RATIO || event.velocityY > CLOSE_VELOCITY;
      if (shouldClose) {
        scheduleOnRN(onClose);
      } else {
        translateY.set(withTiming(0, { duration: ANIMATION_MS }));
      }
    },
  });

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateY.get(), [0, sheetHeight.get()], [1, 0], Extrapolation.CLAMP),
  }));

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.get() }],
  }));

  return (
    <Modal
      visible={mounted}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <GestureHandlerRootView style={styles.fill}>
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable accessibilityRole="button" accessibilityLabel="Cerrar" style={styles.fill} onPress={onClose} />
        </Animated.View>
        <DragGestureContext.Provider value={dragGesture}>
          <Animated.View
            accessibilityViewIsModal
            className={cn("pb-safe absolute bottom-0 left-0 right-0 rounded-t-[20px] bg-white", className)}
            style={sheetStyle}
            onLayout={(event) => {
              sheetHeight.set(event.nativeEvent.layout.height);
            }}
          >
            {children}
          </Animated.View>
        </DragGestureContext.Provider>
      </GestureHandlerRootView>
    </Modal>
  );
}

function BottomSheetDragArea({ children }: { children: ReactNode }) {
  const dragGesture = useContext(DragGestureContext);
  if (!dragGesture) return children;

  return <GestureDetector gesture={dragGesture}>{children}</GestureDetector>;
}

export const BottomSheet = Object.assign(BottomSheetRoot, {
  DragArea: BottomSheetDragArea,
});

const styles = StyleSheet.create({
  fill: { flex: 1 },
  backdrop: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0, backgroundColor: "rgba(0, 0, 0, 0.4)" },
});
