import React, { useCallback, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppTheme } from "@/theme/ThemeContext";
import { useAuth } from "@/store/authContext";
import { STRINGS } from "@/constants/strings";
import { AuthStackScreenProps } from "@/navigation/types";

type Props = AuthStackScreenProps<"Login">;

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function LoginScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { login, isSubmitting, error, clearError } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [fieldError, setFieldError] = useState<string | null>(null);

  const onSubmit = useCallback(async () => {
    setFieldError(null);
    clearError();

    if (!isValidEmail(email)) {
      setFieldError("Enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setFieldError("Password must be at least 6 characters.");
      return;
    }

    try {
      await login({ email, password });

    } catch {
      clearError();
    }
  }, [email, password, login, clearError]);

  const displayError = fieldError ?? error;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.base }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: 24,
          paddingTop: insets.top + 40,
          paddingBottom: insets.bottom + 24,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <Text
          className="text-3xl font-extrabold mb-1  "
          style={{ color: colors.text, alignSelf: "center" }}
        >
          {STRINGS.auth.loginTitle}
        </Text>
        <Text className="text-sm mb-8" style={{ color: colors.muted, alignSelf: "center" }}>
          {STRINGS.auth.loginSubtitle}
        </Text>

        <TextInput
          mode="outlined"
          label={STRINGS.auth.email}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          style={{ backgroundColor: colors.surface, marginBottom: 14 }}
        />

        <TextInput
          mode="outlined"
          label={STRINGS.auth.password}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!passwordVisible}
          autoCapitalize="none"
          style={{ backgroundColor: colors.surface, marginBottom: 6 }}
          right={
            <TextInput.Icon
              icon={passwordVisible ? "eye-off" : "eye"}
              onPress={() => setPasswordVisible((v) => !v)}
              forceTextInputFocus={false}
            />
          }
        />

        {displayError ? (
          <Text className="text-sm mb-2" style={{ color: "#E5484D" }}>
            {displayError}
          </Text>
        ) : null}

        <Button
          mode="contained"
          onPress={onSubmit}
          loading={isSubmitting}
          disabled={isSubmitting}
          buttonColor="#22C55E"
          textColor="#FFFFFF"
          style={{ marginTop: 16, borderRadius: 10 }}
          contentStyle={{ height: 48 }}
        >
          {STRINGS.auth.loginButton}
        </Button>



        <View className="flex-row justify-center mt-8">
          <Text style={{ color: colors.muted }}>{STRINGS.auth.noAccount} </Text>
          <Text
            style={{ color: colors.green, fontWeight: "700" }}
            onPress={() => {
              clearError();
              navigation.navigate("Register");
            }}
          >
            {STRINGS.auth.signUp}
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
