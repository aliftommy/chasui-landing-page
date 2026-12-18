"use client";

import { useEffect, useMemo, useState } from "react";

import { OpeningHours } from "@/lib/content/OpeningHours";
import type { OpeningHoursProps } from "@/lib/content/types";
import { cn } from "@/lib/ui/cn";

/**
 * "Open Daily · 08.00 – 23.30 WITA".
 * Titik hijau berdenyut = sedang buka, titik oranye = sedang tutup
 * (dihitung di browser menurut zona waktu toko, diperbarui tiap menit).
 */
export function OpenStatus({ hours }: { hours: OpeningHoursProps }) {
  const schedule = useMemo(() => new OpeningHours(hours), [hours]);
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setIsOpen(schedule.isOpenAt(new Date()));
    update();
    const timer = window.setInterval(update, 60 * 1000);
    return () => window.clearInterval(timer);
  }, [schedule]);

  return (
    <p
      aria-live="polite"
      className="m-0 inline-flex items-center gap-2 rounded-full border border-brand/12 bg-card/70 px-3.5 py-2 text-[.82rem] font-bold text-ink"
    >
      <span
        className={cn(
          "size-2 rounded-full",
          isOpen ? "animate-pulse-open bg-open motion-reduce:animate-none" : "bg-brand",
        )}
      />
      <span className="sr-only">{isOpen === null ? "" : isOpen ? "Sedang buka. " : "Sedang tutup. "}</span>
      <span>{schedule.text}</span>
    </p>
  );
}
