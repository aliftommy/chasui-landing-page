import { Rng } from "./Rng";

export interface Point {
  x: number;
  y: number;
}

export interface FallingLeafOptions {
  /** kekuatan angin yang mendorong daun ke kiri (1 = normal) */
  force: number;
  /** ukuran daun dalam px */
  size: number;
  color: string;
  /** titik yang disentuh (koordinat adegan): daun lepas di sekitarnya */
  from?: Point | null;
}

const SVG_NS = "http://www.w3.org/2000/svg";
const LEAF_PATH =
  "M12 1.5c-4.6 3-7.4 7.4-7 12 .3 3.4 2.6 5.6 6.1 6.1v3.4h1.8v-3.4c3.5-.5 5.8-2.7 6.1-6.1.4-4.6-2.4-9-7-12z";
const LEAF_VEINS = "M12 5v14M12 10.5l-3-2.5M12 10.5l3-2.5M12 14.5l-3.6-2.8M12 14.5l3.6-2.8";

/**
 * Satu daun yang lepas dari tajuk pohon, terdorong angin ke kiri sambil
 * berayun, berputar & terbalik-balik, lalu menghilang di bawah.
 * Seluruh gerakan dihitung sekali menjadi keyframe Web Animations.
 */
export class FallingLeaf {
  private readonly node: SVGSVGElement;

  constructor(
    private readonly layer: HTMLElement,
    private readonly width: number,
    private readonly height: number,
    private readonly options: FallingLeafOptions,
  ) {
    this.node = FallingLeaf.createNode(options.size, options.color);
  }

  private static createNode(size: number, color: string): SVGSVGElement {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    Object.assign(svg.style, {
      position: "absolute",
      left: "0",
      top: "0",
      width: `${size}px`,
      height: `${size}px`,
      overflow: "visible",
      opacity: "0",
      color,
      willChange: "transform, opacity",
    });

    const leaf = document.createElementNS(SVG_NS, "path");
    leaf.setAttribute("d", LEAF_PATH);
    leaf.setAttribute("fill", "currentColor");

    const veins = document.createElementNS(SVG_NS, "path");
    veins.setAttribute("d", LEAF_VEINS);
    veins.setAttribute("fill", "none");
    veins.setAttribute("stroke", "#FFF6EA");
    veins.setAttribute("stroke-opacity", ".4");
    veins.setAttribute("stroke-width", ".9");
    veins.setAttribute("stroke-linecap", "round");

    svg.append(leaf, veins);
    return svg;
  }

  /** progress 0–1: mulai di tengah perjalanan (mis. 0.4 = sudah 40% jalan). */
  play(progress = 0): Animation {
    const { width: W, height: H } = this;
    const { force, size, from } = this.options;

    // titik lepas: di tajuk pohon yang terlihat (atau di sekitar titik sentuh)
    const cx = from ? clamp(from.x + W * Rng.between(-0.1, 0.1), W * 0.52, W * 0.98) : W * Rng.between(0.56, 0.96);
    const cy = from ? clamp(from.y + H * Rng.between(-0.04, 0.04), H * 0.505, H * 0.65) : H * Rng.between(0.52, 0.63);
    const x0 = cx - size / 2;
    const y0 = cy - size / 2;

    const hop = from ? H * Rng.between(0.006, 0.016) : 0; // terlempar sedikit ke atas saat diguncang
    const fadeIn = from ? 0 : 0.06; // daun yang disentuh langsung terlihat
    const drift = -W * Rng.between(0.22, 0.42) * force; // ke kiri
    const fall = H * Rng.between(0.94, 1.0) - y0;
    const sway = W * Rng.between(0.015, 0.035);
    const swings = Rng.between(1.2, 2.6);
    const flips = Rng.between(1.5, 3.5);
    const spin = Rng.sign() * Rng.between(160, 420);
    const r0 = Rng.between(0, 360);
    const ph = Rng.between(0, Math.PI * 2);

    const frames: Keyframe[] = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const swing = Math.sin(t * Math.PI * 2 * swings + ph);
      const x = x0 + drift * (1 - Math.pow(1 - t, 1.8)) + sway * swing;
      const y =
        y0 +
        fall * Math.pow(t, 1.15) -
        sway * 0.3 * swing * swing -
        hop * Math.sin(Math.min(t / 0.14, 1) * Math.PI);
      const rotate = r0 + spin * t + 28 * swing;
      let flip = Math.cos(t * Math.PI * flips + ph); // daun terbalik-balik
      if (Math.abs(flip) < 0.18) flip = flip < 0 ? -0.18 : 0.18;
      const opacity = t < fadeIn ? t / fadeIn : t > 0.86 ? (1 - t) / 0.14 : 1;
      frames.push({
        transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rotate.toFixed(1)}deg) scale(1, ${flip.toFixed(3)})`,
        opacity: +opacity.toFixed(3),
      });
    }

    this.layer.appendChild(this.node);
    const duration = from ? Rng.between(4500, 7000) : Rng.between(5500, 8500);
    const animation = this.node.animate(frames, { duration, fill: "both" });
    if (progress > 0) animation.currentTime = duration * Math.min(progress, 0.95);
    animation.onfinish = () => this.node.remove();
    return animation;
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
