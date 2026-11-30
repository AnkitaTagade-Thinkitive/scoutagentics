"use client";

// "Particle words" (custom canvas): thousands of dots gather into the assessment's key
// figures, one after another, and scatter away from the pointer.
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const words = [
  { word: "73", caption: "capability domains" },
  { word: "6", caption: "weeks" },
  { word: "AWS", caption: "Fully Funded by AWS!" },
];

const HOLD_MS = 3800;
const COUNT = 2200;
const colors = ["#73fdff", "#22d3ee", "#38bdf8", "#2dd4bf", "#e0fdff"];

type Dot = { x: number; y: number; vx: number; vy: number; tx: number; ty: number };

export function ParticleWords() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const aim = useRef<(word: string) => void>(() => {});
  const reduceMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const activeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let last = performance.now();
    const pointer = { x: -999, y: -999 };
    const dots: Dot[] = Array.from({ length: COUNT }, () => ({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 }));

    /** Draws the word off screen and returns the points it covers. */
    const sample = (word: string) => {
      const off = document.createElement("canvas");
      off.width = Math.max(1, width);
      off.height = Math.max(1, height);
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return [];
      const family = getComputedStyle(document.body).fontFamily;
      let size = height * 0.78;
      o.font = `900 ${size}px ${family}`;
      const wide = o.measureText(word).width;
      if (wide > width * 0.94) size *= (width * 0.94) / wide;
      o.font = `900 ${size}px ${family}`;
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillStyle = "#fff";
      o.fillText(word, off.width / 2, off.height / 2);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const points: [number, number][] = [];
      for (let y = 0; y < off.height; y += 3) {
        for (let x = 0; x < off.width; x += 3) if (data[(y * off.width + x) * 4 + 3] > 128) points.push([x, y]);
      }
      return points;
    };

    const retarget = (word: string) => {
      const points = sample(word);
      if (!points.length) return;
      dots.forEach((d, i) => {
        // A fixed stride spreads the dots evenly and mixes up who goes where.
        const [x, y] = points[(i * 7919) % points.length];
        d.tx = x;
        d.ty = y;
        if (reduceMotion) {
          d.x = x;
          d.y = y;
        }
      });
      if (reduceMotion) paint();
    };

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      colors.forEach((color, c) => {
        ctx.fillStyle = color;
        for (let i = c; i < COUNT; i += colors.length) ctx.fillRect(dots[i].x - 1.4, dots[i].y - 1.4, 2.8, 2.8);
      });
    };

    const tick = (now: number) => {
      const step = Math.max(0, Math.min(2, (now - last) / 16.7));
      last = now;
      const drag = Math.pow(0.82, step);
      for (let i = 0; i < COUNT; i++) {
        const d = dots[i];
        d.vx += (d.tx - d.x) * 0.018 * step;
        d.vy += (d.ty - d.y) * 0.018 * step;
        const dx = d.x - pointer.x;
        const dy = d.y - pointer.y;
        const near = Math.hypot(dx, dy);
        if (near < 70 && near > 0.1) {
          const push = ((70 - near) / 70) * 3.2 * step;
          d.vx += (dx / near) * push;
          d.vy += (dy / near) * push;
        }
        d.vx *= drag;
        d.vy *= drag;
        d.x += d.vx * step;
        d.y += d.vy * step;
      }
      paint();
      if (visible) frame = requestAnimationFrame(tick);
    };

    aim.current = retarget;

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const first = width === 0;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (first) {
        dots.forEach((d) => {
          d.x = Math.random() * width;
          d.y = Math.random() * height;
        });
      }
      retarget(words[activeRef.current].word);
    });
    resize.observe(canvas);
    // Sample again once the site font has loaded.
    document.fonts.ready.then(() => width && retarget(words[activeRef.current].word));

    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      last = performance.now();
      if (visible && !reduceMotion) frame = requestAnimationFrame(tick);
    });
    watch.observe(canvas);

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };
    const leave = () => {
      pointer.x = pointer.y = -999;
    };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointercancel", leave);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointercancel", leave);
    };
  }, [reduceMotion]);

  useEffect(() => {
    activeRef.current = active;
    aim.current(words[active].word);
  }, [active]);

  useEffect(() => {
    if (held || reduceMotion) return;
    const timer = setTimeout(() => setActive((a) => (a + 1) % words.length), HOLD_MS);
    return () => clearTimeout(timer);
  }, [active, held, reduceMotion]);

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="relative">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(34_211_238/0.22),transparent_68%)]" />
        <canvas ref={canvasRef} aria-hidden className="relative h-56 w-full touch-pan-y sm:h-80" />
      </div>
      <ul className="mt-3 flex flex-wrap justify-center gap-3">
        {words.map((w, i) => (
          <li key={w.word}>
            <button
              type="button"
              aria-pressed={active === i}
              onClick={() => {
                setActive(i);
                setHeld(true);
              }}
              className={cn("cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition", active === i ? "border-cyan-200 bg-cyan-400/20 shadow-[0_0_28px_rgb(34_211_238/0.5)]" : "text-body border-white/15 bg-white/[0.03] hover:border-white/40")}
            >
              <span className="text-accent-bright font-extrabold">{w.word}</span> · {w.caption}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
