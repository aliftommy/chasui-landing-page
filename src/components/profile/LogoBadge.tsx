"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";

import { Icon } from "@/components/ui/Icon";
import { cn, REVEAL } from "@/lib/ui/cn";

interface LogoBadgeProps {
  src: string;
  fullSrc: string;
  alt: string;
  style?: CSSProperties;
}

export function LogoBadge({ src, fullSrc, alt, style }: LogoBadgeProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const show = (event: MouseEvent<HTMLAnchorElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || typeof dialog.showModal !== "function") return;
    event.preventDefault();
    setLoaded(false);
    setOpen(true);
    dialog.showModal();
  };

  const close = () => dialogRef.current?.close();

  const isInsideLogo = (event: MouseEvent<HTMLDialogElement>) => {
    const image = imageRef.current;
    if (!image || event.target !== image) return false;
    const rect = image.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    return Math.hypot(dx, dy) <= rect.width / 2;
  };

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    if (imageRef.current?.complete && imageRef.current.naturalWidth) setLoaded(true);
    return () => {
      root.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        className={cn(
          "absolute top-[calc(-38px-var(--logo)/2+6px)] left-1/2 -ml-[calc(var(--logo)/2)] aspect-square w-(--logo)",
          "rounded-full bg-card p-[5px] shadow-badge",
          REVEAL,
        )}
        style={style}
      >
        <a
          href={fullSrc}
          onClick={show}
          aria-label="Lihat logo penuh"
          className="group block size-full cursor-zoom-in overflow-hidden rounded-full [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand"
        >
          <Image
            src={src}
            alt={alt}
            width={480}
            height={480}
            sizes="160px"
            loading="eager"
            className="size-full rounded-full object-cover transition-[scale,filter] duration-300 group-hover:scale-104 group-active:brightness-96 motion-reduce:transition-none"
          />
        </a>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Pratinjau gambar"
        onClick={(event) => !isInsideLogo(event) && close()}
        onClose={() => setOpen(false)}
        className={cn(
          "m-0 size-full max-h-none max-w-none overflow-hidden border-0 bg-transparent p-0",
          "open:grid open:animate-fade-in open:place-items-center motion-reduce:open:animate-none",
          "backdrop:bg-[rgb(38_16_6/0.86)] backdrop:backdrop-blur-[4px]",
        )}
      >
        <button
          type="button"
          aria-label="Tutup"
          className="fixed top-[calc(14px+env(safe-area-inset-top))] right-3.5 grid size-11 cursor-pointer place-items-center rounded-btn border-0 bg-card p-0 text-ink shadow-[0_6px_18px_rgb(0_0_0/0.25)] [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-card"
        >
          <Icon name="close" strokeWidth={2} className="size-[22px]" />
        </button>
        {open && (
          <img
            ref={imageRef}
            src={fullSrc}
            alt={alt}
            onLoad={() => setLoaded(true)}
            className={cn(
              "block aspect-square h-auto max-h-[84dvh] w-auto max-w-[min(92vw,720px)] cursor-default rounded-full bg-card object-cover p-1.5 shadow-[0_20px_60px_rgb(0_0_0/0.45)]",
              "transition-[opacity,scale] duration-300 motion-reduce:transition-none",
              loaded ? "scale-100 opacity-100" : "scale-96 opacity-0",
            )}
          />
        )}
      </dialog>
    </>
  );
}
