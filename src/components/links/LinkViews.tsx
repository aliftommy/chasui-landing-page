"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";

import { Icon } from "@/components/ui/Icon";
import type { LinkProps, OutletListProps } from "@/lib/content/types";
import { cn, REVEAL, revealDelay } from "@/lib/ui/cn";
import { ViewNavigator } from "@/lib/ui/ViewNavigator";

import { LinkButton } from "./LinkButton";

interface LinkViewsProps {
  menu: LinkProps[];
  lists: OutletListProps[];
  /** urutan animasi muncul untuk tombol menu pertama */
  revealStart: number;
}

/**
 * Menu utama & daftar outlet. Tombol yang membuka daftar (GrabFood,
 * Store Locations, ...) mengganti menu dengan daftar tombol (bukan dropdown).
 * Tombol ‹ & tombol back HP kembali ke menu. Link langsung …/#lokasi didukung.
 * Tanpa JS semua tampilan tampil berurutan (lihat <noscript> di layout).
 */
export function LinkViews({ menu, lists, revealStart }: LinkViewsProps) {
  const navigator = useMemo(() => new ViewNavigator(lists), [lists]);
  const [view, setView] = useState<string | null>(null); // null = menu utama
  const [navigated, setNavigated] = useState(false);

  const viewsRef = useRef<HTMLDivElement>(null);
  const titles = useRef(new Map<string, HTMLHeadingElement>());
  const openers = useRef(new Map<string, HTMLAnchorElement>());
  const previous = useRef<string | null>(null);
  const focusAfterShow = useRef(false);

  const show = useCallback((next: string | null, focus: boolean) => {
    focusAfterShow.current = focus;
    setNavigated(true);
    setView(next);
  }, []);

  // alamat awal (#lokasi, ...) & tombol back/forward browser
  useEffect(() => {
    const initial = navigator.current();
    if (initial) show(initial, false);
    return navigator.subscribe((listId) => show(listId, true));
  }, [navigator, show]);

  // setelah berganti tampilan: pastikan terlihat di layar & pindahkan fokus
  useEffect(() => {
    const before = previous.current;
    previous.current = view;
    if (before === view) return;

    const box = viewsRef.current;
    if (box) {
      const top = box.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.75) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: window.scrollY + top - 16, behavior: reduce ? "auto" : "smooth" });
      }
    }

    if (focusAfterShow.current) {
      const target = view ? titles.current.get(view) : before ? openers.current.get(before) : undefined;
      target?.focus({ preventScroll: true });
    }
  }, [view]);

  const openList = (event: MouseEvent<HTMLAnchorElement>, list: OutletListProps) => {
    event.preventDefault();
    navigator.open(list.id, list.hash);
    show(list.id, true);
  };

  const backToMenu = () => {
    if (navigator.back()) show(null, true); // selain itu ditangani lewat popstate
  };

  const sectionClass = (active: boolean) =>
    cn(!active && "hidden", navigated && "animate-view-in motion-reduce:animate-none");

  return (
    <div ref={viewsRef}>
      {/* TAMPILAN 1: menu utama */}
      <section data-view="main" aria-label="Menu utama" className={sectionClass(view === null)}>
        <div className="grid gap-3">
          {menu.map((item, i) => {
            const list = item.listId ? lists.find((l) => l.id === item.listId) : undefined;
            return (
              <LinkButton
                key={`${i}-${item.label}`}
                href={item.href}
                icon={item.icon}
                external={item.external}
                onClick={list ? (event) => openList(event, list) : undefined}
                ref={
                  list
                    ? (node) => {
                        if (node) openers.current.set(list.id, node);
                        else openers.current.delete(list.id);
                      }
                    : undefined
                }
                className={navigated ? undefined : REVEAL}
                style={navigated ? undefined : revealDelay(revealStart + i)}
              >
                {item.label}
              </LinkButton>
            );
          })}
        </div>
      </section>

      {/* TAMPILAN 2+: daftar outlet per platform */}
      {lists.map((list) => (
        <section
          key={list.id}
          id={list.hash}
          data-view={list.id}
          aria-labelledby={`${list.hash}-title`}
          className={sectionClass(view === list.id)}
        >
          <div className="mb-3.5 grid grid-cols-[48px_1fr_48px] items-center">
            <button
              type="button"
              data-view-back
              onClick={backToMenu}
              aria-label="Kembali ke menu utama"
              className={cn(
                "col-start-1 row-start-1 grid size-12 cursor-pointer place-items-center rounded-btn border-0 bg-card p-0 text-brand shadow-btn",
                "transition-[scale] duration-200 active:scale-94 motion-reduce:transition-none",
                "[-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand",
              )}
            >
              <Icon name="chevron-left" strokeWidth={2} className="size-6" />
            </button>
            <h2
              id={`${list.hash}-title`}
              tabIndex={-1}
              ref={(node) => {
                if (node) titles.current.set(list.id, node);
                else titles.current.delete(list.id);
              }}
              className="col-start-2 row-start-1 m-0 text-[1.08rem] font-extrabold tracking-[.02em] text-ink outline-none"
            >
              {list.title}
            </h2>
          </div>
          <div className="grid gap-3">
            {list.items.map((item, i) => (
              <LinkButton key={`${i}-${item.name}`} href={item.href} icon={list.icon} external>
                {item.name}
              </LinkButton>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
