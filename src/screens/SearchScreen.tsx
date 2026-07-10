import React, { useCallback, useEffect, useState, useMemo } from "react";
import { View, Text, TextInput, FlatList, ListRenderItemInfo, ActivityIndicator } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ContentCard } from "@/components/ContentCard";
import { EmptyState, ErrorState } from "@/components/StatusStates";
import { usePaginatedContent } from "@/hooks/usePaginatedContent";
import { api } from "@/services/api";
import { ContentItem } from "@/types/content";
import { useAppTheme } from "@/theme/ThemeContext";
import { MainTabScreenProps } from "@/navigation/types";

function keyExtractor(item: ContentItem) {
  return item.id;
}

const NUM_COLUMNS = 3;

export function SearchScreen({ navigation }: MainTabScreenProps<"Search">) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState<ContentItem[] | null>(null);
  const [searching, setSearching] = useState(false);

  const { items, status, loadingMore, loadMore, reload } = usePaginatedContent();


  useEffect(() => {
    if (query.trim().length === 0) {
      setSearchResults(null);
      return;
    }
    setSearching(true);
    const handle = setTimeout(async () => {
      const results = await api.searchContent(query);
      setSearchResults(results);
      setSearching(false);
    }, 350);
    return () => clearTimeout(handle);
  }, [query]);

  const handlePressItem = useCallback(
    (item: ContentItem) => navigation.navigate("Detail", { contentId: item.id }),
    [navigation]
  );

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<ContentItem>) => (
      <View style={{ flex: 1 / NUM_COLUMNS, alignItems: "center", marginBottom: 16 }}>
        <ContentCard item={item} onPress={handlePressItem} variant="grid" />
      </View>
    ),
    [handlePressItem]
  );

  const isSearchMode = query.trim().length > 0;
  const dataToRender = isSearchMode ? searchResults ?? [] : items;

  const footer = useMemo(() => {
    if (isSearchMode) return null;
    if (!loadingMore) return null;
    return (
      <View className="py-6">
        <ActivityIndicator color={colors.brand} />
      </View>
    );
  }, [isSearchMode, loadingMore, colors.brand]);

  return (
    <View className="flex-1" style={{ backgroundColor: colors.base, paddingTop: insets.top }}>
      <View className="px-4 pb-3">
        <View
          className="flex-row items-center px-3 rounded-xl"
          style={{ backgroundColor: colors.surfaceAlt, height: 44, marginTop: 20 }}
        >
          <MaterialCommunityIcons name="magnify" size={20} color={colors.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search titles, genres..."
            placeholderTextColor={colors.muted}
            style={{ flex: 1, marginLeft: 8, color: colors.text }}
            autoCorrect={false}
            returnKeyType="search"
          />
          {searching ? <ActivityIndicator size="small" color={colors.brand} /> : null}
        </View>
      </View>

      {status === "error" && !isSearchMode ? (
        <ErrorState title="Couldn't load titles" subtitle="Pull down to try again." onRetry={reload} />
      ) : isSearchMode && searchResults !== null && searchResults.length === 0 && !searching ? (
        <EmptyState title="No matches found" subtitle={`Nothing matched "${query}". Try another title.`} />
      ) : (
        <FlatList
          data={dataToRender}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          numColumns={NUM_COLUMNS}
          contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: insets.bottom + 24 }}
          onEndReachedThreshold={0.5}
          onEndReached={isSearchMode ? undefined : loadMore}
          ListFooterComponent={footer}
          initialNumToRender={9}
          maxToRenderPerBatch={9}
          windowSize={7}
          removeClippedSubviews
          ListHeaderComponent={
            <Text className="font-bold text-base mb-3" style={{ color: colors.text }}>
              {isSearchMode ? `Results for "${query}"` : "Discover"}
            </Text>
          }
        />
      )}
    </View>
  );
}
