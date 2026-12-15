import { Montserrat_300Light } from "@expo-google-fonts/montserrat/300Light";
import { Montserrat_400Regular } from "@expo-google-fonts/montserrat/400Regular";
import { Montserrat_500Medium } from "@expo-google-fonts/montserrat/500Medium";
import { Montserrat_600SemiBold } from "@expo-google-fonts/montserrat/600SemiBold";
import { Montserrat_700Bold } from "@expo-google-fonts/montserrat/700Bold";
import { Montserrat_900Black } from "@expo-google-fonts/montserrat/900Black";
import type { FontFamilyDefinition } from "expo-font";

export const appFonts: FontFamilyDefinition[] = [
  {
    fontFamily: "Montserrat",
    fontDefinitions: [
      { path: Montserrat_300Light, weight: 300 },
      { path: Montserrat_400Regular, weight: 400 },
      { path: Montserrat_500Medium, weight: 500 },
      { path: Montserrat_600SemiBold, weight: 600 },
      { path: Montserrat_700Bold, weight: 700 },
      { path: Montserrat_900Black, weight: 900 },
    ],
  },
];
