"use client";

// "Opportunity terrain" (custom canvas): a field of 3D columns ripples while the three
// strongest opportunities rise as beacons. Pointing at the field lifts it. No data is real.
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const GRID = 15;
/** Grid cells of the three beacons, best first. */
const PEAKS = [
  { i: 8, j: 5, height: 0.34, color: [115, 253, 255] },
  { i: 4, j: 9, height: 0.23, color: [45, 212, 191] },
  { i: 12, j: 6, height: 0.17, color: [96, 165, 250] },
];

export function Terrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tagRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let pointer: { x: number; y: number } | null = null;
    const lift = new Float32Array(GRID * GRID);
    const started = performance.now();

    const face = (points: [number, number][], fill: string, edge?: string) => {
      ctx.beginPath();
      points.forEach(([x, y], n) => (n ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (edge) {
        ctx.strokeStyle = edge;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const draw = (now: number) => {
      const t = reduceMotion ? 6 : (now - started) / 1000;
      const tileW = width / (GRID + 0.6);
      const tileH = tileW * 0.5;
      const originX = width / 2;
      const originY = height - GRID * tileH - tileH * 1.4;
      // The beacons grow in over the first two seconds.
      const grow = Math.max(0, Math.min(1, t / 2));
      const eased = 1 - (1 - grow) ** 3;
      // A scanning ring sweeps outwards from the best opportunity.
      const ring = (t * 4.5) % 26;
      ctx.clearRect(0, 0, width, height);

      // Back-to-front order, so nearer columns cover farther ones.
      for (let sum = 0; sum <= (GRID - 1) * 2; sum++) {
        for (let i = Math.max(0, sum - GRID + 1); i <= Math.min(GRID - 1, sum); i++) {
          const j = sum - i;
          const x = originX + ((i - j) * tileW) / 2;
          const y = originY + ((i + j) * tileH) / 2;
          const rank = PEAKS.findIndex((p) => p.i === i && p.j === j);
          const wave = Math.sin(i * 0.65 + t * 1.3) + Math.cos(j * 0.55 - t * 1.05);
          const scan = Math.max(0, 1 - Math.abs(Math.hypot(i - PEAKS[0].i, j - PEAKS[0].j) - ring));
          let near = 0;
          if (pointer) near = Math.max(0, 1 - Math.hypot(pointer.x - x, pointer.y - (y - tileH)) / (tileW * 2.4));
          const cell = i * GRID + j;
          lift[cell] += (near - lift[cell]) * 0.12;
          let h = tileH * (0.55 + (wave + 2) * 0.4 + scan * 0.9 + lift[cell] * 3);
          if (rank >= 0) h += height * PEAKS[rank].height * eased;

          const top = y - h;
          const [r, g, b] = rank >= 0 ? PEAKS[rank].color : [34, 150 + scan * 80, 190 + scan * 50];
          const glow = rank >= 0 ? 1 : Math.min(1, scan * 0.7 + lift[cell]);
          const hw = (tileW / 2) * 0.86;
          const hh = (tileH / 2) * 0.86;

          face([[x - hw, top], [x, top + hh], [x, y + hh], [x - hw, y]], rank >= 0 ? `rgb(${r * 0.35},${g * 0.45},${b * 0.55})` : "#082a39");
          face([[x + hw, top], [x, top + hh], [x, y + hh], [x + hw, y]], rank >= 0 ? `rgb(${r * 0.22},${g * 0.3},${b * 0.4})` : "#051d2a");
          face(
            [[x, top - hh], [x + hw, top], [x, top + hh], [x - hw, top]],
            `rgb(${12 + (r - 12) * (0.18 + glow * 0.82)},${52 + (g - 52) * (0.18 + glow * 0.82)},${70 + (b - 70) * (0.18 + glow * 0.82)})`,
            `rgba(${r},${g},${b},${0.35 + glow * 0.55})`,
          );

          if (rank >= 0) {
            const beam = ctx.createLinearGradient(0, top, 0, top - height * 0.3);
            beam.addColorStop(0, `rgba(${r},${g},${b},${(0.5 - rank * 0.12) * eased})`);
            beam.addColorStop(1, `rgba(${r},${g},${b},0)`);
            ctx.fillStyle = beam;
            ctx.fillRect(x - hw * 0.55, top - height * 0.3, hw * 1.1, height * 0.3);
            const tag = tagRefs.current[rank];
            if (tag) {
              tag.style.transform = `translate3d(${x}px, ${top - hh - 10}px, 0) translate(-50%, -100%)`;
              tag.style.opacity = String(eased);
            }
          }
        }
      }
    };

    const loop = (now: number) => {
      draw(now);
      if (visible && !reduceMotion) frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(performance.now());
    });
    resize.observe(canvas);

    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(loop);
    });
    watch.observe(canvas);

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const leave = () => {
      pointer = null;
    };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [reduceMotion]);

  return (
    <div className="relative mx-auto w-full max-w-[680px]">
      <div className="relative aspect-[10/9] overflow-hidden">
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full touch-pan-y" />
        {["#1 Opportunity", "#2", "#3"].map((label, rank) => (
          <span
            key={label}
            aria-hidden
            ref={(el) => {
              tagRefs.current[rank] = el;
            }}
            className={`pointer-events-none absolute top-0 left-0 rounded-full border px-3 py-1 font-bold whitespace-nowrap opacity-0 will-change-transform ${rank === 0 ? "from-sky-cta to-cyan-cta border-cyan-200 bg-gradient-to-r text-sm shadow-[0_0_30px_#22d3ee]" : "bg-ink/80 border-cyan-300/50 text-xs"}`}
          >
            {label}
          </span>
        ))}
      </div>
      <p className="text-muted mt-2 text-center text-xs">Illustration of ranking opportunities. It does not show real data.</p>
    </div>
  );
}
