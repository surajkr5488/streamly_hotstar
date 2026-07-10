import React, { useCallback, useEffect, useRef, useState } from "react";
import { ActivityIndicator, Pressable, StatusBar, Text, View } from "react-native";
import { useEvent } from "expo";
import { VideoView, useVideoPlayer } from "expo-video";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as ScreenOrientation from "expo-screen-orientation";
import { useContentDetail } from "@/hooks/useContentDetail";
import { ErrorState } from "@/components/StatusStates";
import { useAppTheme } from "@/theme/ThemeContext";
import { RootStackScreenProps } from "@/navigation/types";

/**
 * Full-screen playback.
 *
 * There's no real video CDN behind this mock backend, so each ContentItem
 * carries a `videoUrl` pointing at a public-domain / royalty-free sample
 * clip (Blender Foundation open movies + Google's public test bucket).
 * Swapping in real streaming URLs from a real API requires no changes here.
 */
export function PlayerScreen({ route, navigation }: RootStackScreenProps<"Player">) {
  const { contentId } = route.params;
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { item, status, reload } = useContentDetail(contentId);
  const [controlsVisible, setControlsVisible] = useState(true);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const player = useVideoPlayer(item?.videoUrl ?? null, (p) => {
    p.loop = false;
    p.play();
  });

  const { isPlaying } = useEvent(player, "playingChange", { isPlaying: player.playing });
  const { status: playerStatus } = useEvent(player, "statusChange", { status: player.status });

  const goBack = useCallback(() => navigation.goBack(), [navigation]);

  const togglePlayback = useCallback(() => {
    if (player.playing) {
      player.pause();
    } else {
      player.play();
    }
  }, [player]);

  const skip = useCallback(
    (seconds: number) => {
      player.currentTime = Math.max(0, player.currentTime + seconds);
    },
    [player]
  );

  const scheduleAutoHide = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setControlsVisible(false), 3000);
  }, []);

  const toggleControls = useCallback(() => {
    setControlsVisible((visible) => {
      const next = !visible;
      if (next) scheduleAutoHide();
      return next;
    });
  }, [scheduleAutoHide]);

  useEffect(() => {
    scheduleAutoHide();
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [scheduleAutoHide]);


  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE).catch(() => { });
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP).catch(() => { });
    };
  }, []);

  if (status === "loading" || status === "idle") {
    return (
      <View className="flex-1 items-center justify-center bg-black">
        <StatusBar hidden />
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  if (status === "error" || status === "empty" || !item) {
    return (
      <View className="flex-1 bg-black" style={{ paddingTop: insets.top }}>
        <StatusBar hidden={false} barStyle="light-content" />
        <BackButton onPress={goBack} top={insets.top} />
        <ErrorState
          title="Couldn't load this video"
          subtitle="Please check your connection and try again."
          onRetry={reload}
        />
      </View>
    );
  }

  const isBuffering = playerStatus === "loading";

  return (
    <View className="flex-1 bg-black">
      <StatusBar hidden />
      <Pressable className="flex-1" onPress={toggleControls} accessibilityRole="button">
        <VideoView
          player={player}
          style={{ flex: 1 }}
          contentFit="contain"
          nativeControls={false}
          allowsFullscreen
        />

        {isBuffering && (
          <View className="absolute inset-0 items-center justify-center" pointerEvents="none">
            <ActivityIndicator size="large" color="#FFFFFF" />
          </View>
        )}

        {controlsVisible && (
          <View className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.25)" }}>
            <BackButton onPress={goBack} top={insets.top + 8} title={item.title} />

            <View className="absolute inset-0 items-center justify-center flex-row" style={{ gap: 48 }}>
              <Pressable
                onPress={() => skip(-10)}
                className="items-center justify-center w-14 h-14 rounded-full bg-black/40"
                accessibilityRole="button"
                accessibilityLabel="Rewind 10 seconds"
              >
                <MaterialCommunityIcons name="rewind-10" size={26} color="#FFFFFF" />
              </Pressable>

              <Pressable
                onPress={togglePlayback}
                className="items-center justify-center w-16 h-16 rounded-full bg-white"
                accessibilityRole="button"
                accessibilityLabel={isPlaying ? "Pause" : "Play"}
              >
                <MaterialCommunityIcons name={isPlaying ? "pause" : "play"} size={32} color="#0B0D17" />
              </Pressable>

              <Pressable
                onPress={() => skip(10)}
                className="items-center justify-center w-14 h-14 rounded-full bg-black/40"
                accessibilityRole="button"
                accessibilityLabel="Forward 10 seconds"
              >
                <MaterialCommunityIcons name="fast-forward-10" size={26} color="#FFFFFF" />
              </Pressable>
            </View>
          </View>
        )}
      </Pressable>
    </View>
  );
}

function BackButton({ onPress, top, title }: { onPress: () => void; top: number; title?: string }) {
  return (
    <View
      className="absolute left-0 right-0 flex-row items-center px-4"
      style={{ top }}
    >
      <Pressable
        onPress={onPress}
        className="w-10 h-10 rounded-full items-center justify-center bg-black/40"
        accessibilityRole="button"
        accessibilityLabel="Exit player"
      >
        <MaterialCommunityIcons name="arrow-left" size={22} color="#FFFFFF" />
      </Pressable>
      {title ? (
        <Text numberOfLines={1} className="ml-3 flex-1 text-white font-semibold text-base">
          {title}
        </Text>
      ) : null}
    </View>
  );
}
