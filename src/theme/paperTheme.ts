import { MD3DarkTheme, MD3LightTheme, MD3Theme } from "react-native-paper";

/**
 * Adapts React Native Paper (our chosen component library, per the
 * assignment's "Component Library" requirement) to the app's existing
 * NativeWind palette, so Paper's TextInput/Button/ActivityIndicator
 * feel native to the rest of the UI instead of looking bolted-on.
 */
export function buildPaperTheme(
  isDark: boolean,
  colors: { base: string; surface: string; surfaceAlt: string; text: string; muted: string; brand: string }
): MD3Theme {
  const base = isDark ? MD3DarkTheme : MD3LightTheme;
  return {
    ...base,
    roundness: 10,
    colors: {
      ...base.colors,
      primary: colors.brand,
      background: colors.base,
      surface: colors.surface,
      surfaceVariant: colors.surfaceAlt,
      onSurface: colors.text,
      onSurfaceVariant: colors.muted,
      outline: colors.surfaceAlt,
      error: "#E5484D",
    },
  };
}
