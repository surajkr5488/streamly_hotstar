import React from "react";
import { View, Text, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useAppTheme } from "@/theme/ThemeContext";
import { STRINGS } from "@/constants/strings";

interface StateProps {
  title: string;
  subtitle?: string;
  icon?: keyof typeof MaterialCommunityIcons.glyphMap;
  onRetry?: () => void;
}

export const ErrorState = React.memo(function ErrorState({
  title,
  subtitle,
  icon = "cloud-off-outline",
  onRetry,
}: StateProps) {
  const { colors } = useAppTheme();
  return (
    <View className="flex-1 items-center justify-center px-8" style={{ paddingTop: 80 }}>
      <MaterialCommunityIcons name={icon} size={56} color={colors.muted} />
      <Text className="text-center mt-4 text-lg font-semibold" style={{ color: colors.text }}>
        {title}
      </Text>
      {subtitle ? (
        <Text className="text-center mt-2" style={{ color: colors.muted }}>
          {subtitle}
        </Text>
      ) : null}
      {onRetry ? (
        <Pressable
          onPress={onRetry}
          className="mt-6 px-6 py-3 rounded-full"
          style={{ backgroundColor: colors.brand }}
          accessibilityRole="button"
        >
          <Text className="text-white font-semibold">{STRINGS.common.retry}</Text>
        </Pressable>
      ) : null}
    </View>
  );
});

export const EmptyState = React.memo(function EmptyState({
  title,
  subtitle,
  icon = "movie-search-outline",
}: StateProps) {
  const { colors } = useAppTheme();
  return (
    <View className="flex-1 items-center justify-center px-8" style={{ paddingTop: 80 }}>
      <MaterialCommunityIcons name={icon} size={56} color={colors.muted} />
      <Text className="text-center mt-4 text-lg font-semibold" style={{ color: colors.text }}>
        {title}
      </Text>
      {subtitle ? (
        <Text className="text-center mt-2" style={{ color: colors.muted }}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
});
