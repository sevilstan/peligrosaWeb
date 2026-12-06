type Value = string | number | boolean | undefined;

/**
 * Push an event to the GTM dataLayer. Never pass personal data, chat content or free text typed by visitors.
 * Whether GA4 actually records it is decided by GTM + Consent Mode (analytics_storage).
 */
export function track(event: string, params: Record<string, Value> = {}) {
  if (typeof window === "undefined") return;
  const data: Record<string, Value> = { event, site_language: document.documentElement.lang || undefined };
  for (const [k, v] of Object.entries(params)) if (v !== undefined) data[k] = v;
  (window.dataLayer = window.dataLayer || []).push(data);
}
