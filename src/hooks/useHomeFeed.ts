import { useCallback, useEffect, useState } from "react";
import { api } from "@/services/api";
import { HomeFeed, AsyncStatus } from "@/types/content";

interface UseHomeFeedResult {
  feed: HomeFeed | null;
  status: AsyncStatus;
  refreshing: boolean;
  reload: () => void;
  onRefresh: () => void;
}

export function useHomeFeed(): UseHomeFeedResult {
  const [feed, setFeed] = useState<HomeFeed | null>(null);
  const [status, setStatus] = useState<AsyncStatus>("loading");
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const data = await api.getHomeFeed();
      const isEmpty = data.rows.every((row) => row.items.length === 0);
      setFeed(data);
      setStatus(isEmpty ? "empty" : "success");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const data = await api.getHomeFeed();
      setFeed(data);
      setStatus(data.rows.every((row) => row.items.length === 0) ? "empty" : "success");
    } catch {
      setStatus("error");
    } finally {
      setRefreshing(false);
    }
  }, []);

  return { feed, status, refreshing, reload: load, onRefresh };
}
