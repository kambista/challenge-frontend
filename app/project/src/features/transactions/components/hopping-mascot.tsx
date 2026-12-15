import { useEffect } from "react";
import { Image } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { successEntrance } from "@/features/transactions/animations/success-entrance";
import { cn } from "@/shared/utils/cn";

const HOP_START_MS = 850;
const HOP_COUNT = 2;
const HOP_HEIGHT = 18;

const PHASE_MS = [195, 163, 110, 182] as const;

function hop(values: readonly [number, number, number, number]) {
  return withDelay(
    HOP_START_MS,
    withRepeat(
      withSequence(
        withTiming(values[0], { duration: PHASE_MS[0], easing: Easing.out(Easing.quad) }),
        withTiming(values[1], { duration: PHASE_MS[1], easing: Easing.in(Easing.quad) }),
        withTiming(values[2], { duration: PHASE_MS[2] }),
        withTiming(values[3], { duration: PHASE_MS[3] }),
      ),
      HOP_COUNT,
    ),
  );
}

type HoppingMascotProps = {
  className?: string;
};

export function HoppingMascot({ className }: HoppingMascotProps) {
  const translateY = useSharedValue(0);
  const scaleX = useSharedValue(1);
  const scaleY = useSharedValue(1);

  useEffect(() => {
    translateY.set(hop([-HOP_HEIGHT, 0, 0, 0]));
    scaleX.set(hop([0.97, 1.08, 0.98, 1]));
    scaleY.set(hop([1.04, 0.9, 1.02, 1]));
  }, [translateY, scaleX, scaleY]);

  const hopStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.get() }, { scaleX: scaleX.get() }, { scaleY: scaleY.get() }],
  }));

  return (
    <Animated.View entering={successEntrance.mascot} className={cn("self-center", className)}>
      <Animated.View style={[{ transformOrigin: "bottom" }, hopStyle]}>
        <Image
          source={require("@/assets/images/success-mascot.png")}
          resizeMode="contain"
          className="h-[97px] w-[103px]"
        />
      </Animated.View>
    </Animated.View>
  );
}
