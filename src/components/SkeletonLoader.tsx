import React, { useEffect } from "react";
import { View, DimensionValue } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { useAppTheme } from "@/theme/ThemeContext";

interface SkeletonBlockProps {
  width: DimensionValue;
  height: number;
  radius?: number;
  style?: object;
}

/** A single shimmering rectangle. Building block for all skeleton screens. */
export const SkeletonBlock = React.memo(function SkeletonBlock({
  width,
  height,
  radius = 8,
  style,
}: SkeletonBlockProps) {
  const { colors } = useAppTheme();
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(1, { duration: 700, easing: Easing.ease }), -1, true);
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[
        { width, height, borderRadius: radius, backgroundColor: colors.surfaceAlt },
        animatedStyle,
        style,
      ]}
    />
  );
});

export function HeroSkeleton() {
  return (
    <View className="w-full" style={{ height: 460 }}>
      <SkeletonBlock width="100%" height={460} radius={0} />
    </View>
  );
}

export function CarouselRowSkeleton() {
  return (
    <View className="mt-6 px-4">
      <SkeletonBlock width={160} height={20} style={{ marginBottom: 12 }} />
      <View className="flex-row" style={{ gap: 12 }}>
        {[0, 1, 2].map((i) => (
          <SkeletonBlock key={i} width={120} height={180} radius={12} />
        ))}
      </View>
    </View>
  );
}

export function HomeScreenSkeleton() {
  return (
    <View className="flex-1">
      <HeroSkeleton />
      <CarouselRowSkeleton />
      <CarouselRowSkeleton />
      <CarouselRowSkeleton />
    </View>
  );
}

export function DetailScreenSkeleton() {
  return (
    <View className="flex-1">
      <SkeletonBlock width="100%" height={340} radius={0} />
      <View className="px-4 mt-4" style={{ gap: 10 }}>
        <SkeletonBlock width="70%" height={26} />
        <SkeletonBlock width="40%" height={16} />
        <SkeletonBlock width="100%" height={60} />
      </View>
    </View>
  );
}
