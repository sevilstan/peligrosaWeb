/**
 * Google Tag Manager is the ONLY analytics installation (GA4 is configured inside the GTM container).
 * Override with NEXT_PUBLIC_GTM_ID; set it empty to disable analytics. Build-time value (baked in).
 */
const raw = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-MT545HDW";
export const GTM_ID = /^GTM-[A-Z0-9]+$/.test(raw) ? raw : "";
