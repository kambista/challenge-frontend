import "@/core/styles/global.css";
import "@/core/styles/interop";

import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { GlobalErrorSheet } from "@/core/errors/global-error-sheet";
import { appFonts } from "@/core/fonts/fonts";
import { useIsLoggedIn, useIsOnboardingDone } from "@/entities/session/session.store";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontsError] = useFonts(appFonts);
  const isLoggedIn = useIsLoggedIn();
  const isOnboardingDone = useIsOnboardingDone();

  useEffect(() => {
    if (fontsLoaded || fontsError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontsError]);

  if (!fontsLoaded && !fontsError) {
    return null;
  }

  return (
    // NativeWind reads `*-safe` insets only from a provider rendered in app code; Expo Router's built-in one does not feed them.
    <SafeAreaProvider>
      {/* Reports the keyboard inside Modals too, where React Native's own keyboard events don't reach on Android. */}
      <KeyboardProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={!isLoggedIn}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>

          <Stack.Protected guard={isLoggedIn && !isOnboardingDone}>
            <Stack.Screen name="onboarding" />
          </Stack.Protected>

          <Stack.Protected guard={isLoggedIn && isOnboardingDone}>
            <Stack.Screen name="(app)" />
          </Stack.Protected>
        </Stack>
        <GlobalErrorSheet />
      </KeyboardProvider>
    </SafeAreaProvider>
  );
}
