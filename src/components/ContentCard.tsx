import React, { useCallback } from "react";
import { Pressable, View, Text } from "react-native";
import { Image } from "expo-image";
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from "react-native-reanimated";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ContentItem } from "@/types/content";
import { useAppTheme } from "@/theme/ThemeContext";

interface ContentCardProps {
  item: ContentItem;
  onPress: (item: ContentItem) => void;
  variant?: "poster" | "grid";
}

const BLURHASH = "L5H2EC=PM+yV0g-mq.wG9c010J}I";

/**
 * A single poster card used inside carousels and grids.
 * Wrapped in React.memo — carousels can render dozens of these,
 * so avoiding unnecessary re-renders matters for scroll performance.
 */
function ContentCardBase({ item, onPress, variant = "poster" }: ContentCardProps) {
  const { colors } = useAppTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.94, { damping: 14, stiffness: 220 });
  }, [scale]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 14, stiffness: 220 });
  }, [scale]);

  const handlePress = useCallback(() => onPress(item), [item, onPress]);

  const width = variant === "grid" ? 108 : 128;
  const height = variant === "grid" ? 162 : 190;

  return (
    <Pressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="button"
      accessibilityLabel={item.title}
      style={{ width }}
    >
      <Animated.View style={animatedStyle}>
        <View style={{ width, height, borderRadius: 12, overflow: "hidden" }}>
          <Image
            source={{ uri: item.posterUrl }}
            placeholder={BLURHASH}
            style={{ width, height }}
            contentFit="cover"
            transition={250}
          />
          {item.isNew ? (
            <View
              className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded"
              style={{ backgroundColor: colors.brand }}
            >
              <Text className="text-[10px] font-bold text-white">NEW</Text>
            </View>
          ) : null}
          {item.kind === "live" ? (
            <View className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-danger flex-row items-center">
              <View className="w-1.5 h-1.5 rounded-full bg-white mr-1" />
              <Text className="text-[10px] font-bold text-white">LIVE</Text>
            </View>
          ) : null}
        </View>
        <Text numberOfLines={1} className="mt-1.5 text-xs font-medium" style={{ color: colors.text, width }}>
          {item.title}
        </Text>
        <View className="flex-row items-center mt-0.5" style={{ gap: 4 }}>
          {item.rating > 0 && (
            <>
              <MaterialCommunityIcons name="star" size={11} color="#F5C518" />
              <Text className="text-[10px]" style={{ color: colors.muted }}>
                {item.rating.toFixed(1)}
              </Text>
            </>
          )}
        </View>
      </Animated.View>
    </Pressable>
  );
}

export const ContentCard = React.memo(ContentCardBase);
