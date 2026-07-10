import React, { useCallback, useEffect, useState } from "react";
import { View, Text, ScrollView, Pressable, Switch, Alert } from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { api } from "@/services/api";
import { UserProfile, SettingsItem, AsyncStatus } from "@/types/content";
import { useAppTheme } from "@/theme/ThemeContext";
import { useAuth } from "@/store/authContext";
import { STRINGS } from "@/constants/strings";
import { ErrorState } from "@/components/StatusStates";
import { SkeletonBlock } from "@/components/SkeletonLoader";
import { MainTabScreenProps } from "@/navigation/types";

export function ProfileScreen(_props: MainTabScreenProps<"Profile">) {
  const { colors, isDark, toggleTheme } = useAppTheme();
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [settings, setSettings] = useState<SettingsItem[]>([]);
  const [status, setStatus] = useState<AsyncStatus>("loading");
  const [loggingOut, setLoggingOut] = useState(false);

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const [profileData, settingsData] = await Promise.all([api.getProfile(), api.getSettings()]);
      setProfile(profileData);
      setSettings(settingsData);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleLogout = useCallback(() => {
    Alert.alert(STRINGS.auth.logoutConfirmTitle, STRINGS.auth.logoutConfirmSubtitle, [
      { text: STRINGS.auth.cancel, style: "cancel" },
      {
        text: STRINGS.auth.logout,
        style: "destructive",
        onPress: async () => {
          setLoggingOut(true);
          try {
            await logout();

          } finally {
            setLoggingOut(false);
          }
        },
      },
    ]);
  }, [logout]);

  if (status === "loading") {
    return (
      <View style={{ backgroundColor: colors.base, paddingTop: insets.top + 24, paddingHorizontal: 16, flex: 1 }}>
        <SkeletonBlock width={88} height={88} radius={44} style={{ alignSelf: "center" }} />
        <SkeletonBlock width={140} height={18} style={{ alignSelf: "center", marginTop: 14 }} />
        <SkeletonBlock width="100%" height={80} style={{ marginTop: 28 }} />
      </View>
    );
  }

  if (status === "error" || !profile) {
    return (
      <View style={{ backgroundColor: colors.base, paddingTop: insets.top, flex: 1 }}>
        <ErrorState title="Couldn't load your profile" subtitle="Please try again." onRetry={load} />
      </View>
    );
  }


  const displayName = user?.name ?? profile.name;
  const displayEmail = user?.email ?? profile.email;
  const displayAvatar = user?.avatarUrl ?? profile.avatarUrl;

  return (
    <ScrollView
      style={{ backgroundColor: colors.base }}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 }}
      showsVerticalScrollIndicator={false}
    >
      <Text className="text-xl font-extrabold text-center mb-6" style={{ color: colors.text }}>
        {STRINGS.profile.title}
      </Text>

      <View className="items-center px-4">
        <Image
          source={{ uri: displayAvatar }}
          style={{ width: 88, height: 88, borderRadius: 44 }}
          contentFit="cover"
        />
        <Text className="text-lg font-bold mt-3" style={{ color: colors.text }}>
          {displayName}
        </Text>
        <Text style={{ color: colors.muted }}>{displayEmail}</Text>
        <View className="mt-2 px-3 py-1 rounded-full" style={{ backgroundColor: colors.surfaceAlt }}>
          <Text style={{ color: colors.brand, fontSize: 12, fontWeight: "700" }}>{profile.plan}</Text>
        </View>
      </View>

      <View className="flex-row mt-6 mx-4 rounded-xl overflow-hidden" style={{ backgroundColor: colors.surface }}>
        <StatBlock label={STRINGS.profile.watchlist} value={profile.watchlistCount} colors={colors} />
        <View style={{ width: 1, backgroundColor: colors.surfaceAlt }} />
        <StatBlock label={STRINGS.profile.downloads} value={profile.downloadsCount} colors={colors} />
      </View>

      <Text className="text-sm font-bold mt-8 mb-2 px-4" style={{ color: colors.muted }}>
        {STRINGS.profile.settingsSection.toUpperCase()}
      </Text>
      <View className="mx-4 rounded-xl overflow-hidden" style={{ backgroundColor: colors.surface }}>
        {settings.map((item, index) => (
          <SettingsRow
            key={item.id}
            item={item}
            isLast={index === settings.length - 1}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onLogout={handleLogout}
            loggingOut={loggingOut}
            colors={colors}
          />
        ))}
      </View>
    </ScrollView>
  );
}

function StatBlock({
  label,
  value,
  colors,
}: {
  label: string;
  value: number;
  colors: { text: string; muted: string };
}) {
  return (
    <View className="flex-1 items-center py-4">
      <Text className="text-lg font-extrabold" style={{ color: colors.text }}>
        {value}
      </Text>
      <Text style={{ color: colors.muted, fontSize: 12 }}>{label}</Text>
    </View>
  );
}

function SettingsRow({
  item,
  isLast,
  isDark,
  onToggleTheme,
  onLogout,
  loggingOut,
  colors,
}: {
  item: SettingsItem;
  isLast: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  onLogout: () => void;
  loggingOut: boolean;
  colors: { text: string; muted: string; surfaceAlt: string; brand: string };
}) {
  const isThemeToggle = item.type === "toggle" && item.id === "s1";
  const isLogout = item.type === "action" && item.id === "s6";

  const onPress = isThemeToggle ? onToggleTheme : isLogout ? onLogout : undefined;

  return (
    <Pressable
      onPress={onPress}
      disabled={isLogout && loggingOut}
      className="flex-row items-center px-4"
      style={{
        height: 60,
        borderBottomWidth: isLast ? 0 : 1,
        borderBottomColor: colors.surfaceAlt,
        opacity: isLogout && loggingOut ? 0.6 : 1,
      }}
      accessibilityRole="button"
    >
      <MaterialCommunityIcons
        name={item.icon as keyof typeof MaterialCommunityIcons.glyphMap}
        size={20}
        color={isLogout ? "#E5484D" : colors.muted}
      />
      <View className="flex-1 ml-3">
        <Text style={{ color: isLogout ? "#E5484D" : colors.text, fontWeight: "500" }}>
          {isLogout && loggingOut ? "Logging out..." : item.label}
        </Text>
        {item.description ? (
          <Text style={{ color: colors.muted, fontSize: 11, marginTop: 1 }}>{item.description}</Text>
        ) : null}
      </View>
      {isThemeToggle ? (
        <Switch value={isDark} onValueChange={onToggleTheme} />
      ) : item.type === "navigation" ? (
        <MaterialCommunityIcons name="chevron-right" size={20} color={colors.muted} />
      ) : null}
    </Pressable>
  );
}
