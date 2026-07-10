import React, { createContext, useContext, useMemo, useState, useCallback } from "react";
import { useColorScheme } from "react-native";

type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  mode: ThemeMode;
  isDark: boolean;
  toggleTheme: () => void;
  colors: {
    base: string;
    surface: string;
    surfaceAlt: string;
    text: string;
    muted: string;
    brand: string;
    green: string;
  };
}

const palettes: Record<ThemeMode, ThemeContextValue["colors"]> = {
  light: {
    base: "#F5F6FA",
    surface: "#FFFFFF",
    surfaceAlt: "#EEF0F6",
    text: "#12141C",
    muted: "#6B7080",
    brand: "#635BFF",
    green: "#22C55E"
  },
  dark: {
    base: "#0B0D17",
    surface: "#161923",
    surfaceAlt: "#1F2330",
    text: "#F5F6FA",
    muted: "#8A8FA3",
    brand: "#8B85FF",
    green: "#22C55E"
  },
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>(systemScheme === "light" ? "light" : "dark");

  const toggleTheme = useCallback(() => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      isDark: mode === "dark",
      toggleTheme,
      colors: palettes[mode],
    }),
    [mode, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useAppTheme must be used within a ThemeProvider");
  return ctx;
}
