import { Easing, FadeInDown, FadeInUp, Keyframe } from "react-native-reanimated";

const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
const OVERSHOOT = Easing.bezier(0.34, 1.56, 0.64, 1);

const FOOTER_START_MS = 770;
const FOOTER_STEP_MS = 50;

function riseIn(delay: number) {
  return FadeInDown.withInitialValues({ transform: [{ translateY: 26 }] })
    .duration(450)
    .easing(EASE_OUT)
    .delay(delay);
}

function settleIn(delay: number) {
  return FadeInUp.withInitialValues({ transform: [{ translateY: -8 }] })
    .duration(400)
    .easing(EASE_OUT)
    .delay(delay);
}

export const successEntrance = {
  card: riseIn(0),
  mascot: new Keyframe({
    0: { opacity: 0, transform: [{ scale: 0.4 }] },
    100: { opacity: 1, transform: [{ scale: 1 }], easing: OVERSHOOT },
  })
    .duration(600)
    .delay(200),
  title: settleIn(450),
  data: settleIn(600),
  /** Banner, verification note and button, in that order. */
  footer: (index: number) => riseIn(FOOTER_START_MS + index * FOOTER_STEP_MS),
};
