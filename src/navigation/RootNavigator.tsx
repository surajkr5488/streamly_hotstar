import React from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { NavigationContainer, DarkTheme, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";
import { BottomTabNavigator } from "./BottomTabNavigator";
import { AuthNavigator } from "./AuthNavigator";
import { DetailScreen } from "@/screens/DetailScreen";
import { PlayerScreen } from "@/screens/PlayerScreen";
import { useAppTheme } from "@/theme/ThemeContext";
import { useAuth } from "@/store/authContext";
import { STRINGS } from "@/constants/strings";

const Stack = createNativeStackNavigator<RootStackParamList>();

function SessionRestoreSplash() {
  const { colors } = useAppTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.base, alignItems: "center", justifyContent: "center" }}>
      <ActivityIndicator size="large" color={colors.brand} />
      <Text style={{ color: colors.muted, marginTop: 16 }}>{STRINGS.auth.restoringSession}</Text>
    </View>
  );
}

export function RootNavigator() {
  const { isDark, colors } = useAppTheme();
  const { isRestoring, isAuthenticated } = useAuth();

  const navTheme = isDark
    ? { ...DarkTheme, colors: { ...DarkTheme.colors, background: colors.base, card: colors.surface } }
    : { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: colors.base, card: colors.surface } };


  if (isRestoring) {
    return <SessionRestoreSplash />;
  }

  return (
    <NavigationContainer theme={navTheme}>
      {isAuthenticated ? (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
          <Stack.Screen
            name="Detail"
            component={DetailScreen}
            options={{ animation: "slide_from_right", presentation: "card" }}
          />
          <Stack.Screen
            name="Player"
            component={PlayerScreen}
            options={{ presentation: "fullScreenModal", animation: "fade" }}
          />
        </Stack.Navigator>
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
}
