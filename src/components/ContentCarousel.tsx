import React, { useCallback } from "react";
import { View, Text, FlatList, ListRenderItemInfo, Pressable } from "react-native";
import { ContentItem } from "@/types/content";
import { ContentCard } from "./ContentCard";
import { useAppTheme } from "@/theme/ThemeContext";
import { STRINGS } from "@/constants/strings";

interface ContentCarouselProps {
  title: string;
  items: ContentItem[];
  onPressItem: (item: ContentItem) => void;
  onPressSeeAll?: () => void;
}

const ITEM_WIDTH = 128 + 12;

function keyExtractor(item: ContentItem) {
  return item.id;
}

function CarouselBase({ title, items, onPressItem, onPressSeeAll }: ContentCarouselProps) {
  const { colors } = useAppTheme();

  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<ContentItem>) => (
      <View style={{ marginRight: 12 }}>
        <ContentCard item={item} onPress={onPressItem} />
      </View>
    ),
    [onPressItem]
  );

  const getItemLayout = useCallback(
    (_: ArrayLike<ContentItem> | null | undefined, index: number) => ({
      length: ITEM_WIDTH,
      offset: ITEM_WIDTH * index,
      index,
    }),
    []
  );

  if (items.length === 0) return null;

  return (
    <View className="mt-6">
      <View className="flex-row items-center justify-between px-4 mb-3">
        <Text className="text-base font-bold" style={{ color: colors.text }}>
          {title}
        </Text>
        {onPressSeeAll ? (
          <Pressable onPress={onPressSeeAll} hitSlop={8}>
            <Text className="text-xs font-semibold" style={{ color: colors.brand }}>
              {STRINGS.common.seeAll}
            </Text>
          </Pressable>
        ) : null}
      </View>
      <FlatList
        horizontal
        data={items}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        getItemLayout={getItemLayout}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        initialNumToRender={4}
        maxToRenderPerBatch={4}
        windowSize={5}
        removeClippedSubviews
      />
    </View>
  );
}

export const ContentCarousel = React.memo(CarouselBase);
