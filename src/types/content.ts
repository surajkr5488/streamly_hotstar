export type ContentKind = "movie" | "series" | "live" | "documentary";

export interface Genre {
  id: string;
  label: string;
}

export interface CastMember {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
}

export interface ContentItem {
  id: string;
  title: string;
  kind: ContentKind;
  posterUrl: string;
  backdropUrl: string;
  synopsis: string;
  releaseYear: number;
  durationMinutes: number;
  rating: number;
  maturity: string;
  genres: Genre[];
  cast: CastMember[];
  isNew: boolean;
  isTrending: boolean;
  language: string;
  /** Direct-play URL for the mock video player. Public domain / royalty-free sample clips. */
  videoUrl: string;
}

export interface ContentRow {
  id: string;
  title: string;
  layout: "carousel" | "grid";
  items: ContentItem[];
}

export interface HeroSlide {
  id: string;
  contentId: string;
  title: string;
  tagline: string;
  backdropUrl: string;
  logoText: string;
}

export interface HomeFeed {
  hero: HeroSlide[];
  rows: ContentRow[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  plan: string;
  downloadsCount: number;
  watchlistCount: number;
}

export interface SettingsItem {
  id: string;
  label: string;
  description?: string;
  type: "toggle" | "navigation" | "action";
  icon: string;
}

export type AsyncStatus = "idle" | "loading" | "success" | "error" | "empty";
