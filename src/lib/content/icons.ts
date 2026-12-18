export const ICON_NAMES = [
  "instagram",
  "whatsapp",
  "facebook",
  "tiktok",
  "threads",
  "handshake",
  "grab",
  "gofood",
  "shopee",
  "pin",
  "store",
] as const;

export type IconName = (typeof ICON_NAMES)[number];
