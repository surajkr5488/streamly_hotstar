import React, { useCallback, useEffect, useRef, useState } from "react";
import { View, Text, Pressable, Dimensions, NativeSyntheticEvent, NativeScrollEvent } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeIn } from "react-native-reanimated";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { HeroSlide } from "@/types/content";
import { STRINGS } from "@/constants/strings";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const HERO_HEIGHT = 480;
const AUTO_ROTATE_MS = 5000;

interface HeroBannerProps {
  slides: HeroSlide[];
  onPressPlay: (contentId: string) => void;
  onPressInfo: (contentId: string) => void;
}

export function HeroBanner({ slides, onPressPlay, onPressInfo }: HeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<Animated.FlatList<HeroSlide>>(null);
  const indexRef = useRef(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      const next = (indexRef.current + 1) % slides.length;
      listRef.current?.scrollToOffset({ offset: next * SCREEN_WIDTH, animated: true });
      indexRef.current = next;
      setActiveIndex(next);
    }, AUTO_ROTATE_MS);
    return () => clearInterval(interval);
  }, [slides.length]);

  const onMomentumScrollEnd = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    indexRef.current = index;
    setActiveIndex(index);
  }, []);

  if (slides.length === 0) return null;

  return (
    <View style={{ height: HERO_HEIGHT, width: SCREEN_WIDTH }}>
      <Animated.FlatList
        ref={listRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onMomentumScrollEnd={onMomentumScrollEnd}
        renderItem={({ item }) => (
          <View style={{ width: SCREEN_WIDTH, height: HERO_HEIGHT }}>
            <Image
              source={{ uri: item.backdropUrl }}
              style={{ width: SCREEN_WIDTH, height: HERO_HEIGHT }}
              contentFit="cover"
              transition={300}
            />
            <LinearGradient
              colors={["transparent", "rgba(11,13,23,0.4)", "rgba(11,13,23,0.98)"]}
              style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: HERO_HEIGHT * 0.75 }}
            />
            <Animated.View
              entering={FadeIn.duration(500)}
              style={{ position: "absolute", bottom: 28, left: 20, right: 20 }}
            >
              <Text className="text-white text-3xl font-extrabold" numberOfLines={2}>
                {item.title}
              </Text>
              <Text className="text-white/80 text-sm mt-1 mb-4" numberOfLines={1}>
                {item.tagline}
              </Text>
              <View className="flex-row" style={{ gap: 12 }}>
                <Pressable
                  onPress={() => onPressPlay(item.contentId)}
                  className="flex-row items-center bg-white px-5 py-2.5 rounded-lg"
                  accessibilityRole="button"
                >
                  <MaterialCommunityIcons name="play" size={18} color="#0B0D17" />
                  <Text className="ml-1.5 font-bold text-[#0B0D17]">{STRINGS.common.play}</Text>
                </Pressable>
                <Pressable
                  onPress={() => onPressInfo(item.contentId)}
                  className="flex-row items-center bg-white/20 px-5 py-2.5 rounded-lg"
                  accessibilityRole="button"
                >
                  <MaterialCommunityIcons name="information-outline" size={18} color="#FFFFFF" />
                  <Text className="ml-1.5 font-bold text-white">Info</Text>
                </Pressable>
              </View>
            </Animated.View>
          </View>
        )}
      />
      <View className="flex-row absolute bottom-3 self-center" style={{ gap: 6 }}>
        {slides.map((slide, i) => (
          <View
            key={slide.id}
            className="rounded-full"
            style={{
              width: i === activeIndex ? 16 : 6,
              height: 6,
              backgroundColor: i === activeIndex ? "#FFFFFF" : "rgba(255,255,255,0.4)",
            }}
          />
        ))}
      </View>
    </View>
  );
}
