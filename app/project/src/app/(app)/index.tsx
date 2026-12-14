import { Image, ScrollView } from "react-native";

import { ExchangeCalculator } from "@/features/exchange/components/exchange-calculator";
import { Button } from "@/shared/components/base/button";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-10" edges={["top", "bottom"]}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="px-6 pb-6">
        <Image
          source={require("@/assets/images/logo-small.png")}
          // The @2x/@3x exports are not exact multiples of the 1x size, so the default "cover" would crop the edges.
          resizeMode="contain"
          className="mx-auto mb-14 mt-[10px]"
        />
        <ExchangeCalculator />
        <Button title="Iniciar operación" className="mt-4" />
      </ScrollView>
    </SafeAreaView>
  );
}
