import React, { useCallback, useState } from "react";
import { View, Text, ScrollView, Pressable, Dimensions } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useContentDetail } from "@/hooks/useContentDetail";
import { DetailScreenSkeleton } from "@/components/SkeletonLoader";
import { ErrorState, EmptyState } from "@/components/StatusStates";
import { ContentCarousel } from "@/components/ContentCarousel";
import { useAppTheme } from "@/theme/ThemeContext";
import { STRINGS } from "@/constants/strings";
import { RootStackScreenProps } from "@/navigation/types";
import { ContentItem } from "@/types/content";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const BACKDROP_HEIGHT = 340;

export function DetailScreen({ route, navigation }: RootStackScreenProps<"Detail">) {
  const { contentId } = route.params;
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { item, related, status, reload } = useContentDetail(contentId);
  const [inWatchlist, setInWatchlist] = useState(false);

  const goBack = useCallback(() => navigation.goBack(), [navigation]);
  const goToPlayer = useCallback(
    () => navigation.navigate("Player", { contentId }),
    [navigation, contentId]
  );
  const toggleWatchlist = useCallback(() => setInWatchlist((v) => !v), []);
  const handlePressRelated = useCallback(
    (related: ContentItem) => navigation.push("Detail", { contentId: related.id }),
    [navigation]
  );


  const FloatingBackButton = (
    <Pressable
      onPress={goBack}
      style={{ position: "absolute", top: insets.top + 8, left: 16, zIndex: 10 }}
      className="w-9 h-9 rounded-full bg-black/40 items-center justify-center"
      accessibilityRole="button"
      accessibilityLabel="Go back"
    >
      <MaterialCommunityIcons name="arrow-left" size={22} color="#FFFFFF" />
    </Pressable>
  );

  if (status === "loading") {
    return (
      <View className="flex-1" style={{ backgroundColor: colors.base }}>
        {FloatingBackButton}
        <DetailScreenSkeleton />
      </View>
    );
  }

  if (status === "error") {
    return (
      <View className="flex-1" style={{ backgroundColor: colors.base, paddingTop: insets.top }}>
        {FloatingBackButton}
        <ErrorState title={STRINGS.detail.errorTitle} subtitle={STRINGS.detail.errorSubtitle} onRetry={reload} />
      </View>
    );
  }

  if (status === "empty" || !item) {
    return (
      <View className="flex-1" style={{ backgroundColor: colors.base, paddingTop: insets.top }}>
        {FloatingBackButton}
        <EmptyState title={STRINGS.detail.errorTitle} subtitle={STRINGS.detail.errorSubtitle} />
      </View>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: colors.base }}>
      {FloatingBackButton}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}>
        {/* Header Section: dynamic backdrop with primary visual actions */}
        <View style={{ width: SCREEN_WIDTH, height: BACKDROP_HEIGHT }}>
          <Image
            source={{ uri: item.backdropUrl }}
            style={{ width: SCREEN_WIDTH, height: BACKDROP_HEIGHT }}
            contentFit="cover"
            transition={300}
          />
          <LinearGradient
            colors={["transparent", colors.base]}
            style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: BACKDROP_HEIGHT * 0.6 }}
          />
          <Pressable
            onPress={goToPlayer}
            className="absolute items-center justify-center w-16 h-16 rounded-full bg-white/90"
            style={{ top: BACKDROP_HEIGHT / 2 - 32, left: SCREEN_WIDTH / 2 - 32 }}
            accessibilityRole="button"
            accessibilityLabel={STRINGS.common.play}
          >
            <MaterialCommunityIcons name="play" size={30} color="#0B0D17" />
          </Pressable>
        </View>

        <Animated.View entering={FadeInDown.duration(400)} className="px-4 -mt-6">
          <Text className="text-2xl font-extrabold" style={{ color: colors.text }}>
            {item.title}
          </Text>

          {/* Rich metadata row */}
          <View className="flex-row items-center flex-wrap mt-2" style={{ gap: 8 }}>
            <MetaPill label={item.maturity} colors={colors} />
            <MetaPill label={`${item.releaseYear}`} colors={colors} />
            {item.durationMinutes > 0 && (
              <MetaPill label={`${item.durationMinutes} ${STRINGS.common.minutes}`} colors={colors} />
            )}
            <MetaPill label={item.language} colors={colors} />
            {item.rating > 0 && (
              <View className="flex-row items-center" style={{ gap: 3 }}>
                <MaterialCommunityIcons name="star" size={14} color="#F5C518" />
                <Text style={{ color: colors.text, fontSize: 12, fontWeight: "600" }}>
                  {item.rating.toFixed(1)}
                </Text>
              </View>
            )}
          </View>

          <View className="flex-row flex-wrap mt-3" style={{ gap: 6 }}>
            {item.genres.map((g) => (
              <View key={g.id} className="px-2.5 py-1 rounded-full" style={{ backgroundColor: colors.surfaceAlt }}>
                <Text style={{ color: colors.muted, fontSize: 11 }}>{g.label}</Text>
              </View>
            ))}
          </View>

          {/* Primary actions */}
          <View className="flex-row mt-5" style={{ gap: 10 }}>
            <Pressable
              onPress={goToPlayer}
              className="flex-1 flex-row items-center justify-center py-3 rounded-lg"
              style={{ backgroundColor: colors.brand }}
              accessibilityRole="button"
            >
              <MaterialCommunityIcons name="play" size={18} color="#FFFFFF" />
              <Text className="ml-1.5 font-bold text-white">{STRINGS.common.play}</Text>
            </Pressable>
            <Pressable
              onPress={toggleWatchlist}
              className="items-center justify-center w-12 rounded-lg"
              style={{ backgroundColor: colors.surfaceAlt }}
              accessibilityRole="button"
              accessibilityLabel={STRINGS.common.addToWatchlist}
            >
              <MaterialCommunityIcons
                name={inWatchlist ? "check" : "plus"}
                size={20}
                color={colors.text}
              />
            </Pressable>
            <Pressable
              className="items-center justify-center w-12 rounded-lg"
              style={{ backgroundColor: colors.surfaceAlt }}
              accessibilityRole="button"
              accessibilityLabel={STRINGS.common.download}
            >
              <MaterialCommunityIcons name="download-outline" size={20} color={colors.text} />
            </Pressable>
          </View>

          {/* Overview */}
          <Text className="text-base font-bold mt-6 mb-2" style={{ color: colors.text }}>
            {STRINGS.detail.overviewTitle}
          </Text>
          <Text style={{ color: colors.muted, lineHeight: 20 }}>{item.synopsis}</Text>

          {/* Cast */}
          {item.cast.length > 0 && (
            <>
              <Text className="text-base font-bold mt-6 mb-3" style={{ color: colors.text }}>
                {STRINGS.detail.castTitle}
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View className="flex-row" style={{ gap: 16 }}>
                  {item.cast.map((member) => (
                    <View key={member.id} style={{ width: 76 }} className="items-center">
                      <Image
                        source={{ uri: member.avatarUrl }}
                        style={{ width: 64, height: 64, borderRadius: 32 }}
                        contentFit="cover"
                      />
                      <Text numberOfLines={1} style={{ color: colors.text, fontSize: 11, marginTop: 6 }}>
                        {member.name}
                      </Text>
                      <Text numberOfLines={1} style={{ color: colors.muted, fontSize: 10 }}>
                        {member.role}
                      </Text>
                    </View>
                  ))}
                </View>
              </ScrollView>
            </>
          )}
        </Animated.View>

        {/* More Like This — reuses the carousel component from Home */}
        <ContentCarousel
          title={STRINGS.detail.moreLikeThisTitle}
          items={related}
          onPressItem={handlePressRelated}
        />
      </ScrollView>
    </View>
  );
}

function MetaPill({ label, colors }: { label: string; colors: { muted: string; surfaceAlt: string } }) {
  return (
    <View className="px-2 py-0.5 rounded border" style={{ borderColor: colors.muted }}>
      <Text style={{ color: colors.muted, fontSize: 11 }}>{label}</Text>
    </View>
  );
}
