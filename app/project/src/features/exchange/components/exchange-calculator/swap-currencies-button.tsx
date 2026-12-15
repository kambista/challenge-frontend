import { useEffect, useRef } from "react";
import { Pressable } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

import type { ExchangeOperation } from "@/entities/exchange/types";
import { ArrowsRotateIcon } from "@/shared/components/icons/arrows-rotate-icon";
import { cn } from "@/shared/utils/cn";

const SPIN_DELAY_MS = 120;
const SPIN_DURATION_MS = 400;
const PRESS_DURATION_MS = 150;

type SwapCurrenciesButtonProps = {
  /** Spins the icon on change of this prop */
  operation: ExchangeOperation;
  onPress?: () => void;
  className?: string;
};

export function SwapCurrenciesButton({ operation, onPress, className }: SwapCurrenciesButtonProps) {
  const rotation = useSharedValue(0);
  const pressProgress = useSharedValue(0);
  const previousOperation = useRef(operation);

  useEffect(() => {
    if (previousOperation.current === operation) return;
    previousOperation.current = operation;
    // Accumulates half turns, so every change keeps spinning forward instead of snapping back.
    rotation.set(
      withDelay(
        SPIN_DELAY_MS,
        withTiming(rotation.get() + 180, { duration: SPIN_DURATION_MS, easing: Easing.out(Easing.cubic) }),
      ),
    );
  }, [operation, rotation]);

  const haloStyle = useAnimatedStyle(() => {
    const progress = pressProgress.get();
    return {
      opacity: interpolate(progress, [0, 1], [0.1, 0.2]),
      transform: [{ scale: interpolate(progress, [0, 1], [1, 1.12]) }],
    };
  });

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(pressProgress.get(), [0, 1], [1, 0.94]) }],
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.get()}deg` }],
  }));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Intercambiar monedas"
      onPressIn={() => pressProgress.set(withTiming(1, { duration: PRESS_DURATION_MS }))}
      onPressOut={() => pressProgress.set(withTiming(0, { duration: PRESS_DURATION_MS }))}
      onPress={onPress}
      className={cn("h-[62px] w-[62px] items-center justify-center", className)}
    >
      <Animated.View className="absolute inset-0 rounded-full bg-[#192232]" style={haloStyle} />
      <Animated.View className="h-10 w-10 items-center justify-center rounded-full bg-white" style={buttonStyle}>
        <Animated.View style={iconStyle}>
          <ArrowsRotateIcon size={18} className="text-black" />
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}
