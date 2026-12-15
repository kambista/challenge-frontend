import { useEffect, useState } from "react";
import { View } from "react-native";
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

import { Text } from "@/shared/components/base/text";
import { nw } from "@/shared/styles/nw";
import { cn } from "@/shared/utils/cn";

const PROGRESS_TIMING = { duration: 300, easing: Easing.out(Easing.cubic) };
const DOT_SIZE = 10;

type TransactionStepperProps = {
  steps: readonly string[];
  current: number;
  className?: string;
};

export function TransactionStepper({ steps, current, className }: TransactionStepperProps) {
  const progress = useSharedValue(current);
  // Labels differ in width and each dot sits centered over its label, so the line runs between measured centers.
  const [dotCenters, setDotCenters] = useState<number[]>(() => steps.map(() => 0));

  useEffect(() => {
    progress.set(withTiming(current, PROGRESS_TIMING));
  }, [current, progress]);

  const first = dotCenters[0];
  const last = dotCenters[dotCenters.length - 1];
  // Built outside the worklet: the React Compiler hoists inline callbacks out of it, and the UI thread can't call them.
  const stepIndexes = dotCenters.map((_, index) => index);
  const fillWidths = dotCenters.map((center) => center - first);

  const fillStyle = useAnimatedStyle(() => ({
    width: interpolate(progress.get(), stepIndexes, fillWidths),
  }));

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={`Paso ${current + 1} de ${steps.length}: ${steps[current]}`}
      className={className}
    >
      <View className="absolute h-[2px] bg-gray-40" style={{ top: DOT_SIZE / 2 - 1, left: first, width: last - first }}>
        <Animated.View className="h-full bg-secondary" style={fillStyle} />
      </View>

      <View className="flex-row justify-between">
        {steps.map((label, index) => {
          const reached = index <= current;
          return (
            <View
              key={label}
              className="items-center gap-1.5"
              onLayout={(event) => {
                const { x, width } = event.nativeEvent.layout;
                const center = x + width / 2;
                setDotCenters((centers) => centers.map((value, i) => (i === index ? center : value)));
              }}
            >
              <View
                className={cn(nw`rounded-full`, reached ? nw`bg-secondary` : nw`bg-gray-40`)}
                style={{ width: DOT_SIZE, height: DOT_SIZE }}
              />
              <Text className={cn(nw`text-xs font-semibold`, reached ? nw`text-secondary` : nw`text-gray-40`)}>
                {label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}
