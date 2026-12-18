import type { CSSProperties } from "react";

/** Gabungkan class Tailwind, abaikan yang kosong/false. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Animasi muncul berurutan: urutan ke-i tertunda i x 60ms. */
export const REVEAL = "animate-reveal motion-reduce:animate-none";

export function revealDelay(index: number): CSSProperties {
  return { animationDelay: `${index * 60}ms` };
}
