/** Efek riak (lingkaran membesar) di titik tombol yang ditekan. */
export class RippleEffect {
  private static readonly CLASS_NAME = "pointer-events-none absolute rounded-full bg-brand/14 animate-ripple";

  static spawn(target: HTMLElement, event: { clientX: number; clientY: number }): void {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const dot = document.createElement("span");
    dot.className = RippleEffect.CLASS_NAME;
    Object.assign(dot.style, {
      width: `${size}px`,
      height: `${size}px`,
      left: `${event.clientX - rect.left - size / 2}px`,
      top: `${event.clientY - rect.top - size / 2}px`,
    });
    target.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove(), { once: true });
  }
}
