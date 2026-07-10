import {
  CONTENT_ITEMS,
  CONTENT_ROWS,
  HERO_SLIDES,
  CURRENT_USER,
  SETTINGS_ITEMS,
} from "./mockData";
import { ContentItem, HomeFeed, UserProfile, SettingsItem } from "@/types/content";



const NETWORK_DELAY_MS = 700;

class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiError";
  }
}

function delay<T>(value: T, ms = NETWORK_DELAY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

/** Simulates a real backend flaking occasionally. Pass forceError to test error UI deterministically. */
function maybeFail(forceError?: boolean) {
  if (forceError) {
    throw new ApiError("Unable to reach the server. Please check your connection.");
  }
}

export const api = {
  async getHomeFeed(opts?: { forceError?: boolean }): Promise<HomeFeed> {
    maybeFail(opts?.forceError);
    return delay({ hero: HERO_SLIDES, rows: CONTENT_ROWS });
  },

  /** Paginated fetch used for infinite-scroll grids/carousels. */
  async getContentPage(
    page: number,
    pageSize = 6,
    opts?: { forceError?: boolean }
  ): Promise<{ items: ContentItem[]; hasMore: boolean }> {
    maybeFail(opts?.forceError);
    const start = (page * pageSize) % CONTENT_ITEMS.length;

    const items: ContentItem[] = [];
    for (let i = 0; i < pageSize; i += 1) {
      const item = CONTENT_ITEMS[(start + i) % CONTENT_ITEMS.length];
      if (item) items.push({ ...item, id: `${item.id}-p${page}-${i}` });
    }
    const hasMore = page < 8;
    return delay({ items, hasMore });
  },

  async getContentById(id: string, opts?: { forceError?: boolean }): Promise<ContentItem | null> {
    maybeFail(opts?.forceError);
    const baseId = id.split("-p")[0];
    const found = CONTENT_ITEMS.find((c) => c.id === baseId) ?? null;
    return delay(found);
  },

  async getRelatedContent(id: string): Promise<ContentItem[]> {
    const baseId = id.split("-p")[0];
    const related = CONTENT_ITEMS.filter((c) => c.id !== baseId).slice(0, 6);
    return delay(related);
  },

  async getProfile(opts?: { forceError?: boolean }): Promise<UserProfile> {
    maybeFail(opts?.forceError);
    return delay(CURRENT_USER);
  },

  async getSettings(): Promise<SettingsItem[]> {
    return delay(SETTINGS_ITEMS);
  },

  async searchContent(query: string): Promise<ContentItem[]> {
    const q = query.trim().toLowerCase();
    if (!q) return delay([]);
    const results = CONTENT_ITEMS.filter((c) => c.title.toLowerCase().includes(q));
    return delay(results, 400);
  },
};

export { ApiError };
