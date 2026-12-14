import { Image, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useSessionStore, useUserProfile } from "@/entities/session/session.store";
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
        <Image source={require("@/assets/images/phone.png")} />

        <Text className="mt-7 px-5 text-center text-2xl font-bold text-secondary">
          ¡Felicitaciones{firstName ? ` ${firstName}` : ""}, tu perfil ha sido creado!
        </Text>
        <Text className="mt-7 px-5 text-center text-base font-medium text-gray-60">
          Ya puedes empezar a <Text className="text-base font-medium italic text-gray-60">Kambiar</Text> con la mejor
          tasa del mercado
        </Text>
        <Button className="mt-[60px] w-full" title="Continuar" onPress={useSessionStore.actions.completeOnboarding} />
      </View>
    </SafeAreaView>
  );
}
