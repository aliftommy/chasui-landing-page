import type { CSSProperties } from "react";

import { Icon } from "@/components/ui/Icon";
import type { OpeningHoursProps } from "@/lib/content/types";
import { cn, REVEAL } from "@/lib/ui/cn";

import { CurrentYear } from "./CurrentYear";
import { OpenStatus } from "./OpenStatus";

interface FooterProps {
  hours: OpeningHoursProps;
  copyright: string;
  style?: CSSProperties;
}

const ORNAMENT =
  "pointer-events-none absolute bottom-[calc(48px+env(safe-area-inset-bottom))] -z-10 w-[26%] max-w-[120px] text-leaf opacity-80";

/** Status buka, hak cipta, ornamen daun, dan pita motif yang berjalan. */
export function Footer({ hours, copyright, style }: FooterProps) {
  return (
    <footer className="relative flex-none text-center">
      {/* ornamen daun (dekoratif) */}
      <Icon name="leaves" className={cn(ORNAMENT, "-left-1")} />
      <Icon name="leaves" className={cn(ORNAMENT, "-right-1 -scale-x-100")} />

      <div className={cn("px-6 pt-8 pb-7", REVEAL)} style={style}>
        <OpenStatus hours={hours} />
        <p className="mt-3 mb-0 text-[.75rem] text-ink/55">
          © <CurrentYear initial={new Date().getFullYear()} /> {copyright}
        </p>
      </div>

      {/* pita motif daun dari foto/footer.webp, berjalan dari kanan ke kiri.
          footer-pattern-tile.webp = tepat 1 ulangan motif (61x48 px),
          jadi geser 1 tile = sambungan mulus tanpa patah. */}
      <div aria-hidden="true" className="relative box-content h-12 overflow-hidden bg-band pb-[env(safe-area-inset-bottom)]">
        <div className="absolute top-0 left-0 h-12 w-[calc(100%+61px)] animate-band bg-[url(/assets/footer-pattern-tile.webp)] bg-size-[61px_48px] bg-repeat-x will-change-transform motion-reduce:animate-none" />
      </div>
    </footer>
  );
}
