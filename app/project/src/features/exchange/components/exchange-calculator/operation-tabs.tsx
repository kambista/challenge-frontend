import { useEffect } from "react";
import { Pressable, View } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

import type { ExchangeOperation, ExchangeRate } from "@/entities/exchange/types";
import { getRateForOperation } from "@/entities/exchange/utils";
import { AnimatedNumber } from "@/shared/components/animated-number";
import { Text } from "@/shared/components/base/text";
import { cn } from "@/shared/utils/cn";

const INITIAL_RATE = 3.4;

const TAB_TIMING = { duration: 300, easing: Easing.out(Easing.cubic) };

const positionOf = (operation: ExchangeOperation) => (operation === "sell" ? 1 : 0);

type OperationTabsProps = {
  operation: ExchangeOperation;
  rate: ExchangeRate | null;
  onSelect: (operation: ExchangeOperation) => void;
};

export function OperationTabs({ operation, rate, onSelect }: OperationTabsProps) {
  const position = useSharedValue(positionOf(operation));
  const width = useSharedValue(0);

  useEffect(() => {
    position.set(withTiming(positionOf(operation), TAB_TIMING));
  }, [operation, position]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: (position.get() * width.get()) / 2 }],
  }));

  return (
    <View role="tablist" className="h-10 flex-row" onLayout={(event) => width.set(event.nativeEvent.layout.width)}>
      {/* tabs background */}
      <View className="absolute inset-0 flex-row">
        <View className="flex-1 rounded-t-md bg-white" />
        <View className="flex-1 rounded-t-md bg-white" />
      </View>
      <Animated.View
        className="absolute bottom-0 left-0 top-0 w-1/2 rounded-t-md bg-secondary"
        style={indicatorStyle}
      />
      <Tab
        label="Compra"
        rate={rate ? getRateForOperation("buy", rate) : undefined}
        active={operation === "buy"}
        onPress={() => onSelect("buy")}
      />
      <Tab
        label="Venta"
        rate={rate ? getRateForOperation("sell", rate) : undefined}
        active={operation === "sell"}
        onPress={() => onSelect("sell")}
      />
    </View>
  );
}

type TabProps = {
  label: string;
  rate: number | undefined;
  active: boolean;
  onPress: () => void;
};

function Tab({ label, rate, active, onPress }: TabProps) {
  const activeness = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    activeness.set(withTiming(active ? 1 : 0, TAB_TIMING));
  }, [active, activeness]);

  const inactiveStyle = useAnimatedStyle(() => ({ opacity: 1 - activeness.get() }));
  const activeStyle = useAnimatedStyle(() => ({ opacity: activeness.get() }));

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      className="h-10 flex-1 items-center justify-center"
    >
      <Animated.View style={inactiveStyle}>
        <RateLabel label={label} rate={rate} className="text-gray-40" />
      </Animated.View>
      <Animated.View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        className="absolute inset-0 items-center justify-center"
        style={activeStyle}
      >
        <RateLabel label={label} rate={rate} className="text-white" />
      </Animated.View>
    </Pressable>
  );
}

type RateLabelProps = {
  label: string;
  rate: number | undefined;
  className: string;
};

function RateLabel({ label, rate, className }: RateLabelProps) {
  const textClassName = cn("font-bold", className);

  return (
    <View className="flex-row items-center">
      <Text className={textClassName}>{label}: </Text>
      <AnimatedNumber value={rate ?? INITIAL_RATE} decimals={3} className={textClassName} />
    </View>
  );
}
