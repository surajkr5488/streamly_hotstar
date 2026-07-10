import React, { useCallback } from "react";
import { View, ScrollView, RefreshControl, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHomeFeed } from "@/hooks/useHomeFeed";
import { HeroBanner } from "@/components/HeroBanner";
import { ContentCarousel } from "@/components/ContentCarousel";
import { ContentGridRow } from "@/components/ContentGridRow";
import { HomeScreenSkeleton } from "@/components/SkeletonLoader";
import { ErrorState, EmptyState } from "@/components/StatusStates";
import { useAppTheme } from "@/theme/ThemeContext";
import { STRINGS } from "@/constants/strings";
import { ContentItem } from "@/types/content";
import { MainTabScreenProps } from "@/navigation/types";

export function HomeScreen({ navigation }: MainTabScreenProps<"Home">) {
  const { colors, isDark } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { feed, status, refreshing, onRefresh, reload } = useHomeFeed();

  const goToDetail = useCallback(
    (contentId: string) => navigation.navigate("Detail", { contentId }),
    [navigation]
  );

  const goToPlayer = useCallback(
    (contentId: string) => navigation.navigate("Player", { contentId }),
    [navigation]
  );

  const handlePressItem = useCallback((item: ContentItem) => goToDetail(item.id), [goToDetail]);

  if (status === "loading") {
    return (
      <View className="flex-1" style={{ backgroundColor: colors.base, paddingTop: insets.top }}>
        <HomeScreenSkeleton />
      </View>
    );
  }

  if (status === "error") {
    return (
      <View className="flex-1" style={{ backgroundColor: colors.base, paddingTop: insets.top }}>
        <ErrorState
          title={STRINGS.home.errorTitle}
          subtitle={STRINGS.home.errorSubtitle}
          onRetry={reload}
        />
      </View>
    );
  }

  if (status === "empty" || !feed) {
    return (
      <View className="flex-1" style={{ backgroundColor: colors.base, paddingTop: insets.top }}>
        <EmptyState title={STRINGS.home.emptyTitle} subtitle={STRINGS.home.emptySubtitle} />
      </View>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: colors.base }}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.brand} />
        }
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      >
        <HeroBanner slides={feed.hero} onPressPlay={goToPlayer} onPressInfo={goToDetail} />
        <View style={{ marginTop: 16 }}>
          {feed.rows.map((row) =>
            row.layout === "grid" ? (
              <ContentGridRow key={row.id} title={row.title} items={row.items} onPressItem={handlePressItem} />
            ) : (
              <ContentCarousel
                key={row.id}
                title={row.title}
                items={row.items}
                onPressItem={handlePressItem}
              />
            )
          )}
        </View>
      </ScrollView>
    </View>
  );
}
