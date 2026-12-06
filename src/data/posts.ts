// Blog posts. Write and fact-check every post by hand (see README, "Blog and AI content").
type L<T> = { en: T; tr: T };
export type Block = { t: "h2" | "p"; text: string } | { t: "ul"; items: string[] };
export type Post = { slug: string; date: string; title: L<string>; description: L<string>; body: L<Block[]> };

export const POSTS: Post[] = [
  {
    slug: "how-to-start-chatting-on-telegram",
    date: "2026-12-01",
    title: { en: "How to start chatting with Peligrosa on Telegram", tr: "Peligrosa ile Telegram'da sohbete nasıl başlanır?" },
    description: {
      en: "A short guide to opening Peligrosa on Telegram, choosing a character and sending your first message.",
      tr: "Peligrosa'yı Telegram'da açmak, bir karakter seçmek ve ilk mesajını göndermek için kısa bir rehber.",
    },
    body: {
      en: [
        { t: "p", text: "Peligrosa runs inside Telegram, so there is nothing to download besides the Telegram app you may already use. This guide walks through the first minutes." },
        { t: "h2", text: "Before you start" },
        { t: "p", text: "You only need Telegram on your phone, tablet or computer. Peligrosa works wherever Telegram works." },
        { t: "h2", text: "Step by step" },
        { t: "ul", items: ["Open Telegram and tap the Open in Telegram button on peligrosa.app.", "Press Start in the chat that opens.", "Choose the character you want to talk to.", "Write your first message and the conversation begins."] },
        { t: "h2", text: "Language" },
        { t: "p", text: "Peligrosa supports Turkish and English, and so does this website." },
        { t: "h2", text: "Next steps" },
        { t: "p", text: "Meet all the characters on the home page, and pick the one that fits the conversation you want to have." },
      ],
      tr: [
        { t: "p", text: "Peligrosa Telegram'ın içinde çalışır, yani zaten kullandığın Telegram uygulaması dışında indirmen gereken bir şey yok. Bu rehber ilk dakikaları adım adım anlatıyor." },
        { t: "h2", text: "Başlamadan önce" },
        { t: "p", text: "Telefonunda, tabletinde ya da bilgisayarında Telegram olması yeterli. Peligrosa, Telegram'ın çalıştığı her yerde çalışır." },
        { t: "h2", text: "Adım adım" },
        { t: "ul", items: ["Telegram'ı aç ve peligrosa.app üzerindeki Telegram'da Aç butonuna dokun.", "Açılan sohbette Başlat'a bas.", "Konuşmak istediğin karakteri seç.", "İlk mesajını yaz, sohbet başlasın."] },
        { t: "h2", text: "Dil" },
        { t: "p", text: "Peligrosa Türkçe ve İngilizceyi destekler, bu web sitesi de öyle." },
        { t: "h2", text: "Sonraki adımlar" },
        { t: "p", text: "Ana sayfada tüm karakterlerle tanış ve yapmak istediğin sohbete en uygun olanı seç." },
      ],
    },
  },
];
