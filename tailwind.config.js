/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.tsx", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        base: {
          light: "#F5F6FA",
          dark: "#0B0D17",
        },
        surface: {
          light: "#FFFFFF",
          dark: "#161923",
        },
        surfaceAlt: {
          light: "#EEF0F6",
          dark: "#1F2330",
        },
        brand: {
          DEFAULT: "#635BFF",
          light: "#8B85FF",
          dark: "#4A42D6",
        },
        accent: {
          DEFAULT: "#00D9C0",
        },
        muted: {
          light: "#6B7080",
          dark: "#8A8FA3",
        },
        danger: "#FF5470",
      },
      fontFamily: {
        sans: ["System"],
      },
    },
  },
  plugins: [],
};
