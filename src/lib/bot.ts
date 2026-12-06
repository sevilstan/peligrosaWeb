export const BOT = process.env.NEXT_PUBLIC_BOT_URL || "https://t.me/Peligrosam_bot";
export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://peligrosa.app";
/** Telegram deep link for a character: https://t.me/Peligrosam_bot?start=char_<id> (the bot handles /start char_<id>). */
export const botStart = (id: string) => `${BOT}${BOT.includes("?") ? "&" : "?"}start=char_${id}`;
