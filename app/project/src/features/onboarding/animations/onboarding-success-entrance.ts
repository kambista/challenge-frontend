import { Easing, FadeInDown, Keyframe } from "react-native-reanimated";

const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
const CALM_EASE_OUT = Easing.bezier(0.33, 1, 0.68, 1);

const CASCADE_START_MS = 280;
const CASCADE_STEP_MS = 80;

/**
 * Entrance of the onboarding success screen. Kept quieter than the transaction's: the image grows only slightly
 * with no overshoot, and the rest rises a few pixels, one block after another.
 */
export const onboardingSuccessEntrance = {
  image: new Keyframe({
    0: { opacity: 0, transform: [{ scale: 0.96 }] },
    100: { opacity: 1, transform: [{ scale: 1 }], easing: EASE_OUT },
  })
    .duration(600)
    .delay(200),
  /** Title, message and button, in that order. */
  content: (index: number) =>
    FadeInDown.withInitialValues({ transform: [{ translateY: 8 }] })
      .duration(420)
      .easing(CALM_EASE_OUT)
      .delay(CASCADE_START_MS + index * CASCADE_STEP_MS),
};
