// Edit plans here. Leave `price` empty to show "Coming soon". Display only: no checkout/payment.
type L<T> = { en: T; tr: T };
export type Plan = { id: string; name: L<string>; price: L<string>; highlight?: boolean; features: L<string[]> };

export const PLANS: Plan[] = [
  {
    id: "free", name: { en: "Free", tr: "Ücretsiz" }, price: { en: "Free", tr: "Ücretsiz" },
    features: {
      en: ["Open the bot on Telegram", "Meet the characters", "Turkish and English"],
      tr: ["Botu Telegram'da aç", "Karakterlerle tanış", "Türkçe ve İngilizce"],
    },
  },
  {
    id: "premium", name: { en: "Premium", tr: "Premium" }, price: { en: "", tr: "" }, highlight: true,
    features: {
      en: ["Everything in Free", "More benefits: details coming soon"],
      tr: ["Ücretsiz plandaki her şey", "Daha fazla avantaj: detaylar yakında"],
    },
  },
];
