/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#FFFFFF",
      black: "#000000",
      gray: {
        10: "#F6F6F9",
        20: "#EFF0F6",
        21: "#EEEDED",
        25: "#E0E0E0",
        30: "#CCCCCC",
        40: "#A7A7A7",
        60: "#686868",
      },
      primary: {
        DEFAULT: "#00E3C2",
        "ultra-light": "#B2E7DF",
      },
      secondary: {
        DEFAULT: "#060F26",
        light: "#2D313D",
        lighter: "#606B89",
      },
      green: {
        DEFAULT: "#05BE50",
        lighter: "#D9FFE8",
      },
      red: {
        DEFAULT: "#FF3D4A",
        lighter: "#F1E1E4",
      },
      brown: {
        lighter: "#F9F0E9",
        dark: "#7B3F0A",
      },
      blue: {
        DEFAULT: "#456DD3",
        lighter: "#D2E9FF",
        "ultra-light": "#E8EEF4",
        dark: "#082774",
      },
    },
    extend: {
      fontFamily: {
        montserrat: ["Montserrat"],
      },
    },
  },
  plugins: [],
};
