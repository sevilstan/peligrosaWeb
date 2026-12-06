export const CONSENT_KEY = "peligrosa_consent";
export type Consent = "granted" | "denied";

export function getConsent(): Consent | null {
  try { const v = localStorage.getItem(CONSENT_KEY); return v === "granted" || v === "denied" ? v : null; } catch { return null; }
}

// Google Consent Mode needs the real `arguments` object in the dataLayer, not an array.
function gtag(...args: unknown[]): void;
function gtag() {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer = window.dataLayer || []).push(arguments);
}

function clearGaCookies() {
  const host = location.hostname, parts = host.split("."), root = parts.length > 2 ? parts.slice(-2).join(".") : host;
  document.cookie.split(";").map((c) => c.trim().split("=")[0]).filter((n) => n.startsWith("_ga") || n === "_gid").forEach((n) => {
    for (const d of [null, host, `.${host}`, `.${root}`]) document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
  });
}

/** Store the choice and update Google Consent Mode v2. Ads signals always stay denied (the site runs no ads). */
export function setConsent(choice: Consent) {
  try { localStorage.setItem(CONSENT_KEY, choice); } catch {}
  gtag("consent", "update", { analytics_storage: choice, ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  if (choice === "denied") clearGaCookies();
  window.dispatchEvent(new Event("peligrosa:consent-changed"));
}
