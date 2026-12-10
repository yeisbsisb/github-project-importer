export type Emote = "wave" | "heart" | "laugh" | "shock" | "yawn" | "collapse";

export type EmoteInfo = { id: Emote; icon: string; label: string; seconds: number };

/** HUD order; seconds = how long the emote plays before the character goes back to idle. */
export const EMOTES: ReadonlyArray<EmoteInfo> = [
  { id: "wave", icon: "👋", label: "تلويح", seconds: 3 },
  { id: "heart", icon: "❤️", label: "إرسال قلب", seconds: 3 },
  { id: "laugh", icon: "😂", label: "ضحك", seconds: 3 },
  { id: "shock", icon: "😱", label: "دهشة", seconds: 3 },
  { id: "yawn", icon: "🥱", label: "تثاؤب", seconds: 3 },
  { id: "collapse", icon: "🫠", label: "انهيار", seconds: 4 },
];

export function emoteInfo(id: Emote): EmoteInfo {
  return EMOTES.find((e) => e.id === id) ?? { id, icon: "", label: id, seconds: 3 };
}

/**
 * Floating icon above the head while the emote plays.
 * @param id The emote playing.
 * @returns The icon to show.
 */
export function emoteIcon(id: Emote): string {
  return id === "heart" ? "🫶" : emoteInfo(id).icon;
}
