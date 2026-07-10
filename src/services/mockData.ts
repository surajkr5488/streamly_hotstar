import { ContentItem, ContentRow, HeroSlide, UserProfile, SettingsItem } from "@/types/content";



const backdrop = (seed: string) => `https://picsum.photos/seed/${seed}/1280/720`;
const poster = (seed: string) => `https://picsum.photos/seed/${seed}/500/750`;
const avatar = (seed: string) => `https://picsum.photos/seed/${seed}/200/200`;


const VIDEO_SAMPLES = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
];
const videoFor = (index: number): string => {
  const url = VIDEO_SAMPLES[index % VIDEO_SAMPLES.length];
  if (!url) throw new Error("VIDEO_SAMPLES must not be empty");
  return url;
};

export const CONTENT_ITEMS: ContentItem[] = [
  {
    id: "c1",
    title: "Crimson Horizon",
    kind: "series",
    posterUrl: poster("crimson-horizon"),
    backdropUrl: backdrop("crimson-horizon"),
    synopsis:
      "A stranded fleet of colonists must unite their fractured factions before the horizon storm consumes their last outpost.",
    releaseYear: 2026,
    durationMinutes: 48,
    rating: 8.4,
    maturity: "U/A 16+",
    genres: [{ id: "g1", label: "Sci-Fi" }, { id: "g2", label: "Drama" }],
    cast: [
      { id: "p1", name: "Rhea Malhotra", role: "Cmdr. Isla Vance", avatarUrl: avatar("rhea") },
      { id: "p2", name: "Jonas Ferreira", role: "Dr. Amit Rao", avatarUrl: avatar("jonas") },
    ],
    videoUrl: videoFor(0),
    isNew: true,
    isTrending: true,
    language: "English",
  },
  {
    id: "c2",
    title: "Monsoon Diaries",
    kind: "movie",
    posterUrl: poster("monsoon-diaries"),
    backdropUrl: backdrop("monsoon-diaries"),
    synopsis:
      "Three childhood friends reunite in Kerala during monsoon season, unearthing a decade-old promise none of them kept.",
    releaseYear: 2025,
    durationMinutes: 132,
    rating: 7.9,
    maturity: "U/A 13+",
    genres: [{ id: "g3", label: "Drama" }, { id: "g4", label: "Romance" }],
    cast: [{ id: "p3", name: "Ananya Iyer", role: "Meera", avatarUrl: avatar("ananya") }],
    videoUrl: videoFor(1),
    isNew: false,
    isTrending: true,
    language: "Malayalam",
  },
  {
    id: "c3",
    title: "Iron Circuit",
    kind: "series",
    posterUrl: poster("iron-circuit"),
    backdropUrl: backdrop("iron-circuit"),
    synopsis:
      "An underground street-racing league becomes the battleground for a rogue AI testing humanity's reflexes.",
    releaseYear: 2026,
    durationMinutes: 42,
    rating: 8.1,
    maturity: "U/A 16+",
    genres: [{ id: "g5", label: "Action" }, { id: "g1", label: "Sci-Fi" }],
    cast: [{ id: "p4", name: "Diego Salas", role: "Nico", avatarUrl: avatar("diego") }],
    videoUrl: videoFor(2),
    isNew: true,
    isTrending: false,
    language: "English",
  },
  {
    id: "c4",
    title: "The Last Harvest",
    kind: "documentary",
    posterUrl: poster("last-harvest"),
    backdropUrl: backdrop("last-harvest"),
    synopsis:
      "A ground-level look at smallholder farmers adapting centuries-old techniques to a rapidly shifting climate.",
    releaseYear: 2024,
    durationMinutes: 89,
    rating: 8.7,
    maturity: "U/A 7+",
    genres: [{ id: "g6", label: "Documentary" }],
    cast: [],
    videoUrl: videoFor(3),
    isNew: false,
    isTrending: false,
    language: "Hindi",
  },
  {
    id: "c5",
    title: "Nightshade Bureau",
    kind: "series",
    posterUrl: poster("nightshade"),
    backdropUrl: backdrop("nightshade"),
    synopsis:
      "A disgraced detective is recruited into a black-ops unit that investigates crimes no one is allowed to remember.",
    releaseYear: 2025,
    durationMinutes: 51,
    rating: 8.9,
    maturity: "A",
    genres: [{ id: "g7", label: "Thriller" }, { id: "g2", label: "Drama" }],
    cast: [{ id: "p5", name: "Kavya Reddy", role: "Det. Nora Shah", avatarUrl: avatar("kavya") }],
    videoUrl: videoFor(4),
    isNew: true,
    isTrending: true,
    language: "English",
  },
  {
    id: "c6",
    title: "Spice Route Kitchens",
    kind: "documentary",
    posterUrl: poster("spice-route"),
    backdropUrl: backdrop("spice-route"),
    synopsis:
      "Chefs across four continents retrace the ancient spice trade, one regional kitchen at a time.",
    releaseYear: 2023,
    durationMinutes: 34,
    rating: 7.6,
    maturity: "U/A 7+",
    genres: [{ id: "g6", label: "Documentary" }, { id: "g8", label: "Food" }],
    cast: [],
    videoUrl: videoFor(5),
    isNew: false,
    isTrending: false,
    language: "English",
  },
  {
    id: "c7",
    title: "Live: City Marathon Finals",
    kind: "live",
    posterUrl: poster("marathon"),
    backdropUrl: backdrop("marathon"),
    synopsis: "Streaming live as the top-ranked marathoners battle it out in the final stretch.",
    releaseYear: 2026,
    durationMinutes: 0,
    rating: 0,
    maturity: "U",
    genres: [{ id: "g9", label: "Sports" }],
    cast: [],
    videoUrl: videoFor(6),
    isNew: false,
    isTrending: true,
    language: "English",
  },
  {
    id: "c8",
    title: "Paper Moons",
    kind: "movie",
    posterUrl: poster("paper-moons"),
    backdropUrl: backdrop("paper-moons"),
    synopsis:
      "An origami artist and a lighthouse keeper's daughter build an unlikely friendship across a stormy coastline.",
    releaseYear: 2022,
    durationMinutes: 104,
    rating: 7.3,
    maturity: "U/A 7+",
    genres: [{ id: "g3", label: "Drama" }, { id: "g10", label: "Family" }],
    cast: [{ id: "p6", name: "Elin Kask", role: "Saga", avatarUrl: avatar("elin") }],
    videoUrl: videoFor(7),
    isNew: false,
    isTrending: false,
    language: "English",
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "h1",
    contentId: "c1",
    title: "Crimson Horizon",
    tagline: "The storm doesn't wait for the brave.",
    backdropUrl: backdrop("crimson-horizon-hero"),
    logoText: "CRIMSON HORIZON",
  },
  {
    id: "h2",
    contentId: "c5",
    title: "Nightshade Bureau",
    tagline: "Some cases are erased for a reason.",
    backdropUrl: backdrop("nightshade-hero"),
    logoText: "NIGHTSHADE BUREAU",
  },
  {
    id: "h3",
    contentId: "c2",
    title: "Monsoon Diaries",
    tagline: "A promise the rain remembers.",
    backdropUrl: backdrop("monsoon-hero"),
    logoText: "MONSOON DIARIES",
  },
];

export const CONTENT_ROWS: ContentRow[] = [
  { id: "r1", title: "Trending Now", layout: "carousel", items: CONTENT_ITEMS.filter((i) => i.isTrending) },
  { id: "r2", title: "New Releases", layout: "carousel", items: CONTENT_ITEMS.filter((i) => i.isNew) },
  { id: "r3", title: "Because You Watched Iron Circuit", layout: "carousel", items: [...CONTENT_ITEMS].reverse() },
  { id: "r4", title: "Documentaries To Unwind", layout: "grid", items: CONTENT_ITEMS.filter((i) => i.kind === "documentary") },
  { id: "r5", title: "Top 10 Today", layout: "carousel", items: [...CONTENT_ITEMS].sort((a, b) => b.rating - a.rating) },
];

export const CURRENT_USER: UserProfile = {
  id: "u1",
  name: "Aarav Sharma",
  email: "aarav.sharma@example.com",
  avatarUrl: avatar("aarav-profile"),
  plan: "Premium 4K Annual",
  downloadsCount: 12,
  watchlistCount: 27,
};

export const SETTINGS_ITEMS: SettingsItem[] = [
  { id: "s1", label: "Dark Mode", description: "Switch between light and dark theme", type: "toggle", icon: "theme-light-dark" },
  { id: "s2", label: "Manage Downloads", description: "12 titles downloaded", type: "navigation", icon: "download" },
  { id: "s3", label: "Notification Preferences", type: "navigation", icon: "bell-outline" },
  { id: "s4", label: "Playback Quality", description: "Auto (Data saver off)", type: "navigation", icon: "quality-high" },
  { id: "s5", label: "Manage Subscription", type: "navigation", icon: "credit-card-outline" },
  { id: "s6", label: "Sign Out", type: "action", icon: "logout" },
];
