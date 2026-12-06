"use client";
import { useEffect } from "react";
import { track } from "@/lib/track";

/** Delegated click tracking driven by data attributes: data-cta, data-track-tag, data-lang-to. */
export default function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t?.closest) return;
      const cta = t.closest<HTMLElement>("[data-cta]");
      if (cta) track("telegram_cta_click", { cta_location: cta.dataset.ctaLocation || cta.closest("[id]")?.id || (cta.closest("header") ? "navbar" : "page"), character_id: cta.dataset.characterId });
      const tag = t.closest<HTMLElement>("[data-track-tag]");
      if (tag) track("character_tag_click", { tag: tag.dataset.trackTag });
      const lang = t.closest<HTMLElement>("[data-lang-to]");
      if (lang) track("language_change", { from_language: lang.dataset.langFrom, to_language: lang.dataset.langTo });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
