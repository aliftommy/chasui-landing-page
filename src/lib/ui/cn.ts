import type { CSSProperties } from "react";

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export const REVEAL = "animate-reveal motion-reduce:animate-none";

export function revealDelay(index: number): CSSProperties {
  return { animationDelay: `${index * 60}ms` };
}
