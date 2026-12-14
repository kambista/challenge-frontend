import { cssInterop } from "nativewind";
import { useEffect } from "react";
import { TextInput, type TextInputProps } from "react-native";
import Animated, { Easing, useAnimatedProps, useSharedValue, withTiming } from "react-native-reanimated";

import { cn } from "@/shared/utils/cn";
import { formatNumber } from "@/shared/utils/number";

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);
cssInterop(AnimatedTextInput, { className: "style" });

const COUNT_DURATION_MS = 400;

type AnimatedNumberProps = {
  value: number;
  decimals?: number;
  className?: string;
};

/**
 * Counts from the previous value to the new one on the UI thread.
 * It renders a read-only TextInput because its text can be updated natively each frame, without re-rendering React.
 */
export function AnimatedNumber({ value, decimals = 2, className }: AnimatedNumberProps) {
  const displayed = useSharedValue(value);

  useEffect(() => {
    displayed.set(withTiming(value, { duration: COUNT_DURATION_MS, easing: Easing.out(Easing.cubic) }));
  }, [value, displayed]);

  const animatedProps = useAnimatedProps(() => ({ text: formatNumber(displayed.get(), decimals) }) as TextInputProps);

  const formatted = formatNumber(value, decimals);

  return (
    <AnimatedTextInput
      editable={false}
      pointerEvents="none"
      underlineColorAndroid="transparent"
      defaultValue={formatted}
      accessibilityLabel={formatted}
      animatedProps={animatedProps}
      style={{ includeFontPadding: false, fontVariant: ["tabular-nums"] }}
      className={cn("p-0 font-montserrat text-sm text-black", className)}
    />
  );
}
