import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "@/services/api";
import { ContentItem, AsyncStatus } from "@/types/content";

export function usePaginatedContent() {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [status, setStatus] = useState<AsyncStatus>("loading");
  const [loadingMore, setLoadingMore] = useState(false);
  const pageRef = useRef(0);
  const hasMoreRef = useRef(true);

  const loadFirstPage = useCallback(async () => {
    setStatus("loading");
    pageRef.current = 0;
    try {
      const { items: page, hasMore } = await api.getContentPage(0);
      setItems(page);
      hasMoreRef.current = hasMore;
      setStatus(page.length === 0 ? "empty" : "success");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadFirstPage();
  }, [loadFirstPage]);

  const loadMore = useCallback(async () => {
    if (loadingMore || !hasMoreRef.current || status !== "success") return;
    setLoadingMore(true);
    const nextPage = pageRef.current + 1;
    try {
      const { items: page, hasMore } = await api.getContentPage(nextPage);
      setItems((prev) => [...prev, ...page]);
      pageRef.current = nextPage;
      hasMoreRef.current = hasMore;
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, status]);

  return { items, status, loadingMore, loadMore, reload: loadFirstPage };
}
