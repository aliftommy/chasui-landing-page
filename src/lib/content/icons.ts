/** Nama ikon yang boleh dipakai di data/links.json & data/outlets.json. */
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
