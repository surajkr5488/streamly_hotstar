import "react-native-gesture-handler";
import "./global.css";
import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { PaperProvider } from "react-native-paper";
import { ThemeProvider, useAppTheme } from "@/theme/ThemeContext";
import { AuthProvider } from "@/store/authContext";
import { RootNavigator } from "@/navigation/RootNavigator";
import { buildPaperTheme } from "@/theme/paperTheme";

/**
 * Bridges our own ThemeContext into React Native Paper's theme so the
 * Login/Register screens (built with Paper's TextInput/Button) match
 * the rest of the NativeWind-styled app instead of using Paper's defaults.
 */
function ThemedPaperProvider({ children }: { children: React.ReactNode }) {
  const { isDark, colors } = useAppTheme();
  const paperTheme = buildPaperTheme(isDark, colors);
  return <PaperProvider theme={paperTheme}>{children}</PaperProvider>;
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <ThemedPaperProvider>
            <AuthProvider>
              <RootNavigator />
            </AuthProvider>
          </ThemedPaperProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
