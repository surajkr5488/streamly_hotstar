import React, { useCallback, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppTheme } from "@/theme/ThemeContext";
import { useAuth } from "@/store/authContext";
import { STRINGS } from "@/constants/strings";
import { AuthStackScreenProps } from "@/navigation/types";

type Props = AuthStackScreenProps<"Register">;

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function RegisterScreen({ navigation }: Props) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { register, isSubmitting, error, clearError } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [fieldError, setFieldError] = useState<string | null>(null);

  const onSubmit = useCallback(async () => {
    setFieldError(null);
    clearError();

    if (name.trim().length < 2) {
      setFieldError("Enter your full name.");
      return;
    }
    if (!isValidEmail(email)) {
      setFieldError("Enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setFieldError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setFieldError("Passwords do not match.");
      return;
    }

    try {
      await register({ name, email, password });

    } catch {
      clearError();
    }
  }, [name, email, password, confirmPassword, register, clearError]);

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
        <Text className="text-3xl font-extrabold mb-1" style={{ color: colors.text }}>
          {STRINGS.auth.registerTitle}
        </Text>
        <Text className="text-sm mb-8" style={{ color: colors.muted }}>
          {STRINGS.auth.registerSubtitle}
        </Text>

        <TextInput
          mode="outlined"
          label={STRINGS.auth.fullName}
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          style={{ backgroundColor: colors.surface, marginBottom: 14 }}
        />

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
          style={{ backgroundColor: colors.surface, marginBottom: 14 }}
          right={
            <TextInput.Icon
              icon={passwordVisible ? "eye-off" : "eye"}
              onPress={() => setPasswordVisible((v) => !v)}
              forceTextInputFocus={false}
            />
          }
        />

        <TextInput
          mode="outlined"
          label={STRINGS.auth.confirmPassword}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={!passwordVisible}
          autoCapitalize="none"
          style={{ backgroundColor: colors.surface, marginBottom: 6 }}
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
          {STRINGS.auth.registerButton}
        </Button>

        <View className="flex-row justify-center mt-8">
          <Text style={{ color: colors.muted }}>{STRINGS.auth.haveAccount} </Text>
          <Text
            style={{ color: colors.green, fontWeight: "700" }}
            onPress={() => {
              clearError();
              navigation.navigate("Login");
            }}
          >
            {STRINGS.auth.signIn}
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
