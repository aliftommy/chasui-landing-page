import { Rng } from "./Rng";

const SVG_NS = "http://www.w3.org/2000/svg";

/**
 * Satu garis angin bergelombang (kadang dengan ikal di ujung) yang
 * meluncur dari kanan ke kiri di langit atas gerai.
 * Satuan = viewBox gambar 720x1280.
 */
export class WindLine {
  private readonly node: SVGPathElement;

  constructor(private readonly layer: SVGSVGElement) {
    this.node = document.createElementNS(SVG_NS, "path");
    this.node.setAttribute("d", WindLine.randomPath());
    this.node.setAttribute("pathLength", "100");
    const style: Record<string, string> = {
      fill: "none",
      stroke: "rgba(140, 100, 58, .55)",
      "stroke-width": "1.5",
      "stroke-linecap": "round",
      "stroke-dasharray": "24 200",
      "stroke-dashoffset": "24",
      "vector-effect": "non-scaling-stroke",
      opacity: "0",
    };
    for (const [name, value] of Object.entries(style)) this.node.setAttribute(name, value);
  }

  private static randomPath(): string {
    const y = Rng.between(655, 780); // langit di atas gerai
    const x0 = Rng.between(700, 780);
    const seg = Rng.between(90, 150);
    const a = Rng.between(8, 18) * Rng.sign();
    let d =
      `M${x0.toFixed(0)} ${y.toFixed(0)}` +
      ` c${-seg * 0.35} ${-a} ${-seg * 0.65} ${-a} ${-seg} 0` +
      ` s${-seg * 0.65} ${a} ${-seg} 0` +
      ` s${-seg * 0.65} ${-a} ${-seg} 0`;

    if (Rng.chance(0.5)) {
      const k = Rng.between(0.8, 1.3); // ikal ke atas
      const c = (dx: number, dy: number) => `${(dx * k).toFixed(1)} ${(dy * k).toFixed(1)}`;
      d +=
        ` c${c(-12, 0)} ${c(-22, -6)} ${c(-22, -14)}` +
        ` c${c(0, -7)} ${c(6, -11)} ${c(11, -10)}` +
        ` c${c(6, 1)} ${c(7, 9)} ${c(1, 11)}`;
    }
    return d;
  }

  play(delay = 0): Animation {
    this.layer.appendChild(this.node);
    const animation = this.node.animate(
      [
        { strokeDashoffset: "24", opacity: 0 },
        { strokeDashoffset: "-0.8", opacity: 1, offset: 0.2 },
        { strokeDashoffset: "-62.8", opacity: 1, offset: 0.7 },
        { strokeDashoffset: "-100", opacity: 0 },
      ],
      { duration: Rng.between(1600, 2200), delay, easing: "cubic-bezier(.35, .1, .45, 1)", fill: "both" },
    );
    animation.onfinish = () => this.node.remove();
    return animation;
  }
}
