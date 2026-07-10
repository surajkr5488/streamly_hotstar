import { api, ApiError } from "@/services/api";

describe("api.getHomeFeed", () => {
  it("resolves hero slides and content rows", async () => {
    const feed = await api.getHomeFeed();
    expect(feed.hero.length).toBeGreaterThan(0);
    expect(feed.rows.length).toBeGreaterThan(0);
  });

  it("throws an ApiError when forceError is passed", async () => {
    await expect(api.getHomeFeed({ forceError: true })).rejects.toThrow(ApiError);
  });
});

describe("api.getContentPage", () => {
  it("returns the requested page size and respects hasMore", async () => {
    const page0 = await api.getContentPage(0, 4);
    expect(page0.items).toHaveLength(4);
    expect(typeof page0.hasMore).toBe("boolean");
  });
});

describe("api.searchContent", () => {
  it("returns an empty array for a blank query", async () => {
    const results = await api.searchContent("   ");
    expect(results).toEqual([]);
  });

  it("finds a known title case-insensitively", async () => {
    const results = await api.searchContent("crimson");
    expect(results.some((item) => item.title === "Crimson Horizon")).toBe(true);
  });
});
