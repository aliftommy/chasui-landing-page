"use client";

import type { CSSProperties, MouseEventHandler, ReactNode, Ref } from "react";

import { ButtonIcon } from "@/components/ui/Icon";
import type { IconName } from "@/lib/content/icons";
import { cn } from "@/lib/ui/cn";
import { RippleEffect } from "@/lib/ui/RippleEffect";

interface LinkButtonProps {
  href: string;
  icon: IconName;
  children: ReactNode;
  /** buka di tab baru */
  external?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLAnchorElement>;
}

/** Tombol besar: teks di kiri, ikon di pojok kanan, efek riak saat ditekan. */
export function LinkButton({ href, icon, children, external, onClick, className, style, ref }: LinkButtonProps) {
  return (
    <a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      onPointerDown={(event) => RippleEffect.spawn(event.currentTarget, event)}
      style={style}
      className={cn(
        "relative flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-3 overflow-hidden",
        "rounded-btn bg-card pr-[18px] pl-[22px] text-left text-[1.04rem] font-bold tracking-[.005em] text-ink no-underline shadow-btn select-none",
        "transition-[translate,scale,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-btn-hover active:scale-98 motion-reduce:transition-none",
        "[-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand",
        className,
      )}
    >
      <span className="min-w-0 flex-1">{children}</span>
      <ButtonIcon name={icon} />
    </a>
  );
}
