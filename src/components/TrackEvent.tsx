"use client";
import { useEffect, useRef } from "react";
import { track } from "@/lib/track";

/** Fires one event when the page mounts (e.g. view_character). */
export default function TrackEvent({ event, params }: { event: string; params?: Record<string, string | number | boolean> }) {
  const sent = useRef(false);
  useEffect(() => {
    const id = setTimeout(() => { if (!sent.current) { sent.current = true; track(event, params); } }, 50);
    return () => clearTimeout(id);
  }, [event, params]);
  return null;
}
