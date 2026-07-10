import { useCallback, useEffect, useState } from "react";
import { api } from "@/services/api";
import { ContentItem, AsyncStatus } from "@/types/content";

export function useContentDetail(contentId: string) {
  const [item, setItem] = useState<ContentItem | null>(null);
  const [related, setRelated] = useState<ContentItem[]>([]);
  const [status, setStatus] = useState<AsyncStatus>("loading");

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const [detail, relatedItems] = await Promise.all([
        api.getContentById(contentId),
        api.getRelatedContent(contentId),
      ]);
      if (!detail) {
        setStatus("empty");
        return;
      }
      setItem(detail);
      setRelated(relatedItems);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }, [contentId]);

  useEffect(() => {
    load();
  }, [load]);

  return { item, related, status, reload: load };
}
