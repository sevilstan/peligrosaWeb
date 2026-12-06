"use client";
export default function CookieSettingsButton({ label }: { label: string }) {
  return <button type="button" onClick={() => window.dispatchEvent(new Event("peligrosa:consent-open"))} className="text-left text-mist/70 hover:text-mist">{label}</button>;
}
