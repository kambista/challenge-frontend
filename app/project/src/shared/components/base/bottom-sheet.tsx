import { createContext, type ReactNode, useContext, useEffect } from "react";
import { Modal, Pressable, useWindowDimensions } from "react-native";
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

const ANIMATION_MS = 250;
const CLOSE_DISTANCE_RATIO = 0.3;
const CLOSE_VELOCITY = 800;

const DragGestureContext = createContext<PanGesture | null>(null);

type BottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
};

function BottomSheetRoot({ visible, onClose, children }: BottomSheetProps) {
  const { height: windowHeight } = useWindowDimensions();
  const { value: mounted, setTrue: mount, setFalse: unmount } = useBoolean(visible);

  const translateY = useSharedValue(windowHeight);
  const sheetHeight = useSharedValue(windowHeight);
  const isLaidOut = useSharedValue(false);

  if (visible && !mounted) mount();

  // Starts once the Modal is on screen: started on mount, the sheet flashed at its final spot before sliding in.
  const slideIn = () => {
    translateY.set(withTiming(0, { duration: ANIMATION_MS }));
  };

  useEffect(() => {
    if (visible) return;
    translateY.set(
      withTiming(sheetHeight.get(), { duration: ANIMATION_MS }, (finished) => {
        if (!finished) return;
        isLaidOut.set(false);
        scheduleOnRN(unmount);
      }),
    );
  }, [visible, translateY, sheetHeight, isLaidOut, unmount]);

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
    opacity: isLaidOut.get() ? 1 : 0,
    transform: [{ translateY: translateY.get() }],
  }));

  return (
    <Modal
      visible={mounted}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onShow={slideIn}
      onRequestClose={onClose}
    >
      {/* The Modal can paint a frame before it has its real size, which places the sheet off its anchor; it stays hidden until then. */}
      <GestureHandlerRootView
        onLayout={(event) => {
          if (event.nativeEvent.layout.height > 0) isLaidOut.set(true);
        }}
      >
        <Animated.View className="absolute inset-0 bg-black/40" style={backdropStyle}>
          <Pressable accessibilityRole="button" accessibilityLabel="Cerrar" className="flex-1" onPress={onClose} />
        </Animated.View>
        <DragGestureContext.Provider value={dragGesture}>
          <Animated.View
            accessibilityViewIsModal
            className="pb-safe absolute bottom-0 left-0 right-0 rounded-t-[20px] bg-white"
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
