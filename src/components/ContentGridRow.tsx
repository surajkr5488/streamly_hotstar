import React, { useCallback } from "react";
import { View, Text, FlatList, ListRenderItemInfo } from "react-native";
import { ContentItem } from "@/types/content";
import { ContentCard } from "./ContentCard";
import { useAppTheme } from "@/theme/ThemeContext";

interface ContentGridRowProps {
  title: string;
  items: ContentItem[];
  onPressItem: (item: ContentItem) => void;
}

function keyExtractor(item: ContentItem) {
  return item.id;
}

function GridRowBase({ title, items, onPressItem }: ContentGridRowProps) {
  const { colors } = useAppTheme();

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<ContentItem>) => (
      <View style={{ marginRight: 10, marginBottom: 12 }}>
        <ContentCard item={item} onPress={onPressItem} variant="grid" />
      </View>
    ),
    [onPressItem]
  );

  if (items.length === 0) return null;

  return (
    <View className="mt-6 px-4">
      <Text className="text-base font-bold mb-3" style={{ color: colors.text }}>
        {title}
      </Text>
      <FlatList
        data={items}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        numColumns={3}
        scrollEnabled={false}
        initialNumToRender={6}
        removeClippedSubviews
      />
    </View>
  );
}

export const ContentGridRow = React.memo(GridRowBase);
