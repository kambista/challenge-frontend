import { Image, View } from "react-native";
import Animated from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { useSessionStore, useUserProfile } from "@/entities/session/session.store";
import { onboardingSuccessEntrance } from "@/features/onboarding/animations/onboarding-success-entrance";
import { Button } from "@/shared/components/base/button";
import { Text } from "@/shared/components/base/text";
import { ScreenHeader } from "@/shared/components/screen-header";

export default function OnboardingSuccessScreen() {
  const profile = useUserProfile();
  const firstName = profile?.fullName.trim().split(/\s+/)[0];

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top", "bottom"]}>
      <ScreenHeader title="Perfil creado con éxito" hideBackAction />

      <View className="flex-1 items-center justify-center px-6">
        <Animated.View entering={onboardingSuccessEntrance.image}>
          <Image source={require("@/assets/images/phone.png")} />
        </Animated.View>

        <Animated.View entering={onboardingSuccessEntrance.content(0)} className="mt-7 px-5">
          <Text className="text-center text-2xl font-bold text-secondary">
            ¡Felicitaciones{firstName ? ` ${firstName}` : ""}, tu perfil ha sido creado!
          </Text>
        </Animated.View>
        <Animated.View entering={onboardingSuccessEntrance.content(1)} className="mt-7 px-5">
          <Text className="text-center text-base font-medium text-gray-60">
            Ya puedes empezar a <Text className="text-base font-medium italic text-gray-60">Kambiar</Text> con la mejor
            tasa del mercado
          </Text>
        </Animated.View>
        <Animated.View entering={onboardingSuccessEntrance.content(2)} className="mt-[60px] w-full">
          <Button title="Continuar" onPress={useSessionStore.actions.completeOnboarding} />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}
