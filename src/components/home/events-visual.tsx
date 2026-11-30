"use client";

// Live visual for the Event Intelligence card (custom, decorative): a flood of noisy
// events funnels into the RI² core and leaves as one clean signal. No data is real.
import { useEffect, useRef } from "react";

type Dot = { t: number; lane: number; speed: number; size: number; color: string; wobble: number };

const noise = ["248,113,113", "251,191,36", "148,163,184", "148,163,184", "240,249,255"];

export function EventsVisual() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let time = 0;
    let dots: Dot[] = [];

    const spawn = (t: number): Dot => ({
      t,
      lane: Math.random() * 2 - 1,
      speed: 0.0022 + Math.random() * 0.0042,
      size: 1.2 + Math.random() * 2.6,
      color: noise[Math.floor(Math.random() * noise.length)],
      wobble: Math.random() * Math.PI * 2,
    });

    /** Height of the clean outgoing signal: calm, with a regular heartbeat. */
    const signal = (x: number) => {
      const phase = (((x - time * 2.2) % 190) + 190) % 190;
      if (phase < 12) return -phase * 3.4;
      if (phase < 28) return -41 + (phase - 12) * 4.6;
      if (phase < 40) return 33 - (phase - 28) * 2.75;
      return 0;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const coreX = width * 0.58;
      const midY = height / 2;
      ctx.globalCompositeOperation = "lighter";

      // Incoming noise squeezes into the core.
      for (const d of dots) {
        const squeeze = Math.pow(1 - d.t, 0.7);
        const x = d.t * coreX;
        const y = midY + d.lane * height * 0.46 * squeeze + Math.sin(time * 0.09 + d.wobble) * 7 * squeeze;
        ctx.fillStyle = `rgba(${d.t > 0.78 ? "45,212,191" : d.color},${Math.min(1, d.t * 5)})`;
        ctx.beginPath();
        ctx.arc(x, y, d.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${d.color},0.18)`;
        ctx.fillRect(x - 16, y - 0.6, 16, 1.2);
      }

      // One clean signal comes out.
      ctx.lineJoin = "round";
      for (const [lineWidth, color] of [[9, "rgba(45,212,191,0.18)"], [2.5, "rgba(153,246,228,1)"]] as const) {
        ctx.lineWidth = lineWidth;
        ctx.strokeStyle = color;
        ctx.beginPath();
        for (let x = coreX; x <= width; x += 3) {
          const y = midY + signal(x) * Math.min(1, (x - coreX) / 60);
          if (x === coreX) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const tick = () => {
      time += 1;
      for (let i = 0; i < dots.length; i++) {
        dots[i].t += dots[i].speed * (1 + dots[i].t);
        if (dots[i].t >= 1) dots[i] = spawn(0);
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ({ width, height } = canvas.getBoundingClientRect());
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = Array.from({ length: Math.min(230, Math.round(width / 2.6)) }, () => spawn(Math.random()));
      draw();
    };

    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(tick);
    });
    watcher.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="relative h-72 overflow-hidden bg-[radial-gradient(circle_at_58%_50%,rgb(20_184_166/0.3),transparent_68%)] sm:h-80">
      <canvas ref={ref} className="absolute inset-0 size-full" />
      {/* RI² core, positioned where the canvas funnels to */}
      <div className="absolute top-1/2 left-[58%] grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center">
        <span className="absolute inset-0 animate-ping rounded-full border-2 border-teal-300/60 [animation-duration:2.4s] motion-reduce:hidden" />
        <span className="animate-orbit-fast absolute inset-0 rounded-full border-2 border-dashed border-teal-300/70 [animation-duration:9s]" />
        <span className="to-ink grid size-20 place-items-center rounded-full border-2 border-teal-200 bg-radial from-teal-500 text-2xl font-extrabold text-white shadow-[0_0_55px_rgb(45_212_191/0.85)]">
          RI²
        </span>
      </div>
      <span className="bg-ink/80 text-soft absolute top-3 left-4 rounded-full border border-white/15 px-3 py-1 text-xs font-bold">Millions of events</span>
      <span className="bg-ink/80 absolute top-3 right-4 rounded-full border border-teal-300/50 px-3 py-1 text-xs font-bold text-teal-200">Reduced alert noise</span>
    </div>
  );
}
