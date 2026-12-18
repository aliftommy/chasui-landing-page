import { FallingLeaf, type Point } from "./FallingLeaf";
import { Rng } from "./Rng";
import type { SceneSettings } from "./SceneSettings";
import { WindLine } from "./WindLine";

/** Elemen-elemen adegan hero (lihat components/hero/HeroScene.tsx). */
export interface SceneElements {
  /** kotak adegan seukuran gambar 720x1280 */
  scene: HTMLElement;
  /** tombol pohon (goyangan pelan lewat CSS) */
  tree: HTMLElement;
  /** lapisan getaran saat pohon disentuh */
  shaker: HTMLElement;
  /** gambar pohon (hembusan angin) */
  treeImage: HTMLElement;
  /** lapisan garis angin */
  wind: SVGSVGElement;
  /** lapisan daun jatuh */
  leaves: HTMLElement;
}

/**
 * Mengatur semua gerakan di gambar hero:
 * - saat halaman dibuka, beberapa daun sudah melayang
 * - hembusan angin berkala: pohon terdorong, garis angin, beberapa daun lepas
 * - di sela hembusan, daun terus jatuh satu per satu dengan jarak tetap
 * - pohon disentuh: bergetar & daun berjatuhan dari titik sentuh
 * Berhenti sendiri saat hero tidak terlihat atau tab disembunyikan.
 */
export class TreeScene {
  private readonly timers = new Set<number>();
  private observer: IntersectionObserver | null = null;
  private inView = true;
  private destroyed = false;

  constructor(
    private readonly el: SceneElements,
    private readonly settings: SceneSettings,
  ) {}

  /** Browser mendukung animasi & pengguna tidak memilih "kurangi gerakan". */
  static isSupported(): boolean {
    return (
      typeof Element !== "undefined" &&
      typeof Element.prototype.animate === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  start(): void {
    // begitu halaman dibuka, beberapa daun sudah melayang di berbagai ketinggian
    // (dibuat bergiliran tiap ±1/10 detik supaya tidak membebani satu momen)
    const opening = Rng.int(this.settings.startLeaves);
    for (let i = 0; i < opening; i++) {
      this.later(() => this.dropLeaf(Rng.between(0.6, 1), null, Rng.between(0.05, 0.55)), i * 110);
    }
    // hembusan pertama segera datang, lalu daun terus berjatuhan
    this.later(() => this.gustLoop(), 700);
    this.later(() => this.idleLoop(), Rng.inRange(this.settings.idleLeafEverySeconds) * 1000);

    if ("IntersectionObserver" in window) {
      this.observer = new IntersectionObserver(([entry]) => {
        this.inView = entry.isIntersecting;
        this.el.tree.style.animationPlayState = this.inView ? "" : "paused";
      });
      this.observer.observe(this.el.scene.parentElement ?? this.el.scene);
    }
  }

  destroy(): void {
    this.destroyed = true;
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers.clear();
    this.observer?.disconnect();
    this.el.tree.style.animationPlayState = "";
    for (const node of [this.el.treeImage, this.el.shaker]) node.getAnimations().forEach((a) => a.cancel());
    this.el.leaves.replaceChildren();
    this.el.wind.replaceChildren();
  }

  /**
   * Pohon disentuh: bergetar & daun berjatuhan.
   * point = posisi sentuh di layar (clientX/Y), null = dari keyboard.
   */
  tap(point: { clientX: number; clientY: number } | null): void {
    if (this.destroyed) return;
    const rect = this.el.scene.getBoundingClientRect();
    const from: Point = point
      ? { x: point.clientX - rect.left, y: point.clientY - rect.top }
      : { x: rect.width * Rng.between(0.62, 0.9), y: rect.height * Rng.between(0.53, 0.6) };

    this.shake();
    const count = Rng.int(this.settings.tap.leaves);
    for (let i = 0; i < count; i++) {
      this.later(() => this.dropLeaf(Rng.between(0.4, 0.8), from), i * Rng.between(30, 70));
    }
  }

  private get running(): boolean {
    return this.inView && !document.hidden && !this.destroyed;
  }

  /** Hembusan angin tiap beberapa detik (data/scene.json → gust.everySeconds). */
  private gustLoop(): void {
    if (this.running) this.gust();
    this.later(() => this.gustLoop(), Rng.inRange(this.settings.gust.everySeconds) * 1000);
  }

  /** Di sela hembusan, 1 daun jatuh dengan jarak tetap (idleLeafEverySeconds). */
  private idleLoop(): void {
    if (this.running) this.dropLeaf(Rng.between(0.6, 0.85));
    this.later(() => this.idleLoop(), Rng.inRange(this.settings.idleLeafEverySeconds) * 1000);
  }

  /** Hembusan angin: pohon terdorong lalu memantul, garis angin, daun lepas. */
  private gust(): void {
    const p = Rng.between(0.8, 1.25);
    const deg = (v: number) => `rotate(${(v * p).toFixed(2)}deg)`;
    this.el.treeImage.animate(
      [
        { transform: "rotate(0deg)" },
        { transform: deg(-1.5), offset: 0.22 },
        { transform: deg(-0.8), offset: 0.4 },
        { transform: deg(-1.3), offset: 0.55 },
        { transform: deg(0.45), offset: 0.78 },
        { transform: "rotate(0deg)" },
      ],
      { duration: 3400, easing: "ease-in-out" },
    );

    const lines = Rng.int(this.settings.gust.windLines);
    for (let i = 0; i < lines; i++) new WindLine(this.el.wind).play(i * Rng.between(250, 450));

    const leaves = Rng.int(this.settings.gust.leaves);
    for (let i = 0; i < leaves; i++) {
      this.later(() => this.running && this.dropLeaf(Rng.between(1, 1.3)), 200 + i * Rng.between(200, 400));
    }
  }

  /** Getaran cepat; sentuhan beruntun saling menumpuk (composite "add"). */
  private shake(): void {
    const p = Rng.between(0.9, 1.15);
    const keys = [0, -2.2, 1.9, -1.5, 1.1, -0.7, 0.4, -0.15, 0];
    this.el.shaker.animate(
      keys.map((v) => ({ transform: `rotate(${(v * p).toFixed(2)}deg)` })),
      { duration: 650, easing: "ease-out", composite: "add" },
    );
  }

  /** progress > 0 = daun dimulai di tengah perjalanannya (sudah melayang). */
  private dropLeaf(force: number, from: Point | null = null, progress = 0): void {
    const limit = from ? this.settings.tap.maxLeaves : this.settings.maxLeaves;
    if (this.el.leaves.childElementCount >= limit) return;
    const { clientWidth: width, clientHeight: height } = this.el.scene;
    if (!width || !height) return;

    new FallingLeaf(this.el.leaves, width, height, {
      force,
      from,
      size: width * Rng.inRange(this.settings.leafSize),
      color: Rng.pick(this.settings.leafColors),
    }).play(progress);
  }

  private later(fn: () => void, ms: number): void {
    const id = window.setTimeout(() => {
      this.timers.delete(id);
      if (!this.destroyed) fn();
    }, ms);
    this.timers.add(id);
  }
}
