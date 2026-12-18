import type { CSSProperties } from "react";

import { Icon } from "@/components/ui/Icon";
import type { LinkProps } from "@/lib/content/types";
import { cn, REVEAL } from "@/lib/ui/cn";

/** Deretan ikon sosial media (data/links.json → socials). */
export function SocialLinks({ items, style }: { items: LinkProps[]; style?: CSSProperties }) {
  return (
    <nav aria-label="Sosial media" className={cn("mt-[18px] mb-[22px] flex justify-center gap-2.5", REVEAL)} style={style}>
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          aria-label={item.label}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noopener noreferrer" : undefined}
          className={cn(
            "grid size-12 place-items-center rounded-btn bg-card text-brand shadow-btn",
            "transition-[translate,scale] duration-200 hover:-translate-y-0.5 active:scale-94 motion-reduce:transition-none",
            "[-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand",
          )}
        >
          <Icon name={item.icon} className="size-6" />
        </a>
      ))}
    </nav>
  );
}
