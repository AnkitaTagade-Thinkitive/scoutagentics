"use client";

// Custom canvas: streams of events falling behind the hero.
import { useEffect, useRef } from "react";

const colors = ["115,253,255", "34,211,238", "45,212,191", "14,165,233", "248,113,113"];

export function EventRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let drops: { x: number; y: number; speed: number; length: number; color: string }[] = [];

    const spawn = (y: number) => ({
      x: Math.round((Math.random() * width) / 22) * 22,
      y,
      speed: 1.4 + Math.random() * 3.6,
      length: 30 + Math.random() * 110,
      // Red streaks are rare: the occasional event that matters.
      color: colors[Math.random() < 0.06 ? 4 : Math.floor(Math.random() * 4)],
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const d of drops) {
        const trail = ctx.createLinearGradient(0, d.y - d.length, 0, d.y);
        trail.addColorStop(0, `rgba(${d.color},0)`);
        trail.addColorStop(1, `rgba(${d.color},0.75)`);
        ctx.fillStyle = trail;
        ctx.fillRect(d.x, d.y - d.length, 2, d.length);
        ctx.fillStyle = `rgb(${d.color})`;
        ctx.fillRect(d.x - 1, d.y - 3, 4, 4);
      }
    };

    const tick = () => {
      for (let i = 0; i < drops.length; i++) {
        drops[i].y += drops[i].speed;
        if (drops[i].y - drops[i].length > height) drops[i] = spawn(-Math.random() * 200);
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
      drops = Array.from({ length: Math.min(90, Math.round(width / 18)) }, () => spawn(Math.random() * height));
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

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-60 [mask-image:linear-gradient(black,black_55%,transparent)]" />;
}
