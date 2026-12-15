import { Redirect, router } from "expo-router";
import { useEffect, useState } from "react";
import { Image, View } from "react-native";
import Animated from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { CURRENCY_SYMBOLS } from "@/entities/exchange/constants";
import { getCurrenciesForOperation } from "@/entities/exchange/utils";
import { useTransactionStore } from "@/entities/transaction/transaction.store";
import { successEntrance } from "@/features/transactions/animations/success-entrance";
import { HoppingMascot } from "@/features/transactions/components/hopping-mascot";
import { Button } from "@/shared/components/base/button";
import { Text } from "@/shared/components/base/text";
import { nw } from "@/shared/styles/nw";
import { formatNumber } from "@/shared/utils/number";

export default function TransactionSuccessScreen() {
  const [{ quote, receipt }] = useState(() => useTransactionStore.getState());

  useEffect(() => {
    useTransactionStore.actions.reset();
  }, []);

  if (!quote || !receipt) return <Redirect href="/" />;

  const { destination } = getCurrenciesForOperation(quote.operation);

  return (
    <SafeAreaView className="flex-1 flex-col justify-center bg-gray-10" edges={["top", "bottom"]}>
      <View className="px-[38.5px]">
        <Animated.View
          entering={successEntrance.card}
          className="rounded-lg border border-gray-25 bg-white p-5 pb-[20.5] pt-6"
        >
          <HoppingMascot />

          <Animated.View entering={successEntrance.title}>
            <Text className="mt-9 border-b border-gray-30 pb-3 text-center text-xl font-bold text-secondary">
              ¡Constancia enviada!
            </Text>
          </Animated.View>

          <Animated.View entering={successEntrance.data} className="mt-3 gap-2.5">
            <View>
              <Text className={labelCn}>Código Kambista</Text>
              <Text selectable className={valueCn}>
                {receipt.code}
              </Text>
            </View>
            <Text className="font-medium text-secondary">*Usa tu código para dar seguimiento a tu operación.</Text>
            <View>
              <Text className={labelCn}>Monto a recibir</Text>
              <Text className={valueCn}>
                {CURRENCY_SYMBOLS[destination]} {formatNumber(quote.amountReceived, 2)}
              </Text>
            </View>
            <View>
              <Text className={labelCn}>Tiempo estimado de espera</Text>
              <Text className={valueCn}>{receipt.estimatedWait}</Text>
            </View>
          </Animated.View>
        </Animated.View>

        <Animated.View
          entering={successEntrance.footer(0)}
          className="mt-3 w-full"
          style={{ aspectRatio: BANNER_ASPECT_RATIO }}
        >
          <Image
            source={require("@/assets/images/discounts-banner.png")}
            accessibilityLabel="Disfruta de descuentos en los mejores comercios"
            resizeMode="contain"
            className="h-full w-full"
          />
        </Animated.View>

        <Animated.View entering={successEntrance.footer(1)} className="mt-5">
          <Text className="text-center text-secondary">
            Verificaremos tu operación. Puedes ver su estado en “Mis operaciones”.
          </Text>
        </Animated.View>
      </View>

      <Animated.View entering={successEntrance.footer(2)} className="px-7 pt-8">
        <Button title="Volver a inicio" onPress={() => router.dismissTo("/")} />
      </Animated.View>
    </SafeAreaView>
  );
}

const BANNER_ASPECT_RATIO = 316 / 84;

const labelCn = nw`font-bold text-gray-60`;
const valueCn = nw`mt-1 ps-3 text-base font-bold text-secondary`;
