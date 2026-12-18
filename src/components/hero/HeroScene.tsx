"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";

import type { SceneSettings } from "@/lib/scene/SceneSettings";
import { TreeScene } from "@/lib/scene/TreeScene";
import { cn } from "@/lib/ui/cn";

/*
 * Gambar hero = 2 lapisan:
 *   hero-base.webp → gambar Open Daily tanpa pohon (720x1280)
 *   hero-tree.webp → pohon (dari foto/pohon.webp) yang bergoyang
 * Posisi & titik putar pohon diukur dari foto/pohon.webp (941x1672):
 * lebarnya sedikit melewati tepi kanan supaya batang tidak terlihat
 * terpotong saat bergoyang; titik putar = pangkal batang di tepi kanan.
 */
const TREE_ORIGIN = "origin-[94.38%_47.86%]";

interface HeroSceneProps {
  alt: string;
  settings: SceneSettings;
}

export function HeroScene({ alt, settings }: HeroSceneProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const treeRef = useRef<HTMLButtonElement>(null);
  const shakerRef = useRef<HTMLSpanElement>(null);
  const treeImageRef = useRef<HTMLImageElement>(null);
  const windRef = useRef<SVGSVGElement>(null);
  const leavesRef = useRef<HTMLDivElement>(null);
  const engine = useRef<TreeScene | null>(null);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const [scene, tree, shaker, treeImage, wind, leaves] = [
      sceneRef.current,
      treeRef.current,
      shakerRef.current,
      treeImageRef.current,
      windRef.current,
      leavesRef.current,
    ];
    if (!scene || !tree || !shaker || !treeImage || !wind || !leaves) return;
    if (!TreeScene.isSupported()) return; // "kurangi gerakan" aktif: pohon diam

    const treeScene = new TreeScene({ scene, tree, shaker, treeImage, wind, leaves }, settings);
    treeScene.start();
    engine.current = treeScene;
    setInteractive(true);
    return () => {
      treeScene.destroy();
      engine.current = null;
      setInteractive(false);
    };
  }, [settings]);

  // sentuh / klik = titik sentuh; Enter / Spasi (detail 0) = acak
  const onTreeClick = (event: MouseEvent<HTMLButtonElement>) => {
    engine.current?.tap(event.detail > 0 ? { clientX: event.clientX, clientY: event.clientY } : null);
  };

  return (
    <header className="relative aspect-[720/640] flex-none overflow-hidden bg-hero">
      {/* adegan = gambar 720x1280 utuh, rata bawah: yang terlihat hanya separuh bawahnya */}
      <div ref={sceneRef} className="absolute inset-x-0 bottom-0 aspect-[720/1280]">
        <Image
          src="/assets/hero-base.webp"
          alt={alt}
          width={720}
          height={1280}
          preload
          unoptimized
          className="size-full"
        />

        <button
          ref={treeRef}
          type="button"
          aria-label="Goyangkan pohon"
          aria-hidden={!interactive}
          tabIndex={interactive ? 0 : -1}
          onClick={onTreeClick}
          className={cn(
            "absolute top-[40.43%] left-[50.05%] block w-[52.92%] border-0 bg-transparent p-0",
            "animate-tree-sway select-none touch-manipulation motion-reduce:animate-none",
            "[-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none]",
            "focus-visible:rounded-xl focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-brand",
            interactive ? "cursor-pointer" : "cursor-default",
            TREE_ORIGIN,
          )}
        >
          {/* lapisan getaran saat pohon disentuh */}
          <span ref={shakerRef} className={cn("block", TREE_ORIGIN)}>
            <Image
              ref={treeImageRef}
              src="/assets/hero-tree.webp"
              alt=""
              width={498}
              height={443}
              preload
              unoptimized
              draggable={false}
              className={cn("h-auto w-full", TREE_ORIGIN)}
            />
          </span>
        </button>

        {/* garis angin & daun jatuh (diisi oleh TreeScene) */}
        <svg
          ref={windRef}
          viewBox="0 0 720 1280"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full overflow-visible motion-reduce:hidden"
        />
        <div ref={leavesRef} aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden" />
      </div>
    </header>
  );
}
