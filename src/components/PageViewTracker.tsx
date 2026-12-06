"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { track } from "@/lib/track";

/**
 * One `page_view` per route: the first load and every App Router navigation.
 * GTM must NOT also send an automatic page_view (see docs/ANALYTICS.md), otherwise the first view is counted twice.
 */
export default function PageViewTracker() {
  const path = usePathname();
  const last = useRef<string | null>(null);
  useEffect(() => {
    const id = setTimeout(() => {
      if (last.current === path) return; // also guards React Strict Mode's double effect
      last.current = path;
      track("page_view", { page_path: path, page_location: window.location.origin + path, page_title: document.title });
    }, 50);
    return () => clearTimeout(id);
  }, [path]);
  return null;
}
