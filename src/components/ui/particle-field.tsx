"use client";

// Custom canvas fields: "vortex" (particles spiralling into a core) and "warp" (star tunnel).
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Particle = { angle: number; dist: number; speed: number; size: number; hue: number };

const colors = ["115,253,255", "34,211,238", "14,165,233", "45,212,191"];

export function ParticleField({
  variant,
  className,
  boost = false,
}: {
  variant: "vortex" | "warp";
  className?: string;
  boost?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const boostRef = useRef(boost);

  useEffect(() => {
    boostRef.current = boost;
  }, [boost]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let speedUp = 1;
    let particles: Particle[] = [];

    const spawn = (dist: number): Particle => ({
      angle: Math.random() * Math.PI * 2,
      dist,
      speed: 0.4 + Math.random(),
      size: 0.6 + Math.random() * 1.8,
      hue: Math.floor(Math.random() * colors.length),
    });

    const step = () => {
      speedUp += ((boostRef.current ? 4 : 1) - speedUp) * 0.06;
      // Fade the previous frame instead of clearing it, which leaves light trails.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      const cx = width / 2;
      const cy = height * (variant === "vortex" ? 0.42 : 0.5);
      const reach = Math.hypot(width, height) / 1.6;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const position = () =>
          variant === "vortex"
            ? [cx + Math.cos(p.angle) * p.dist * 1.35, cy + Math.sin(p.angle) * p.dist * 0.62]
            : [cx + Math.cos(p.angle) * p.dist, cy + Math.sin(p.angle) * p.dist];
        const [x1, y1] = position();
        if (variant === "vortex") {
          p.angle += (0.0016 + 0.9 / (p.dist + 90)) * p.speed * speedUp;
          p.dist -= 0.45 * p.speed * speedUp;
          if (p.dist < 30) particles[i] = spawn(reach * (0.7 + Math.random() * 0.4));
        } else {
          p.dist += (0.5 + p.dist * 0.014) * p.speed * speedUp;
          if (p.dist > reach) particles[i] = spawn(20 + Math.random() * 120);
        }
        if (particles[i] !== p) continue;
        const [x2, y2] = position();
        const alpha = variant === "vortex" ? Math.min(0.85, (p.dist - 30) / 200) : Math.min(0.9, p.dist / 320);
        ctx.strokeStyle = `rgba(${colors[p.hue]},${alpha})`;
        ctx.lineWidth = p.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    };

    const tick = () => {
      step();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ({ width, height } = canvas.getBoundingClientRect());
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(520, Math.round((width * height) / 2400));
      particles = Array.from({ length: count }, () => spawn(30 + Math.random() * (Math.hypot(width, height) / 1.6)));
      // A still frame with short trails for visitors who prefer reduced motion.
      if (still) for (let i = 0; i < 14; i++) step();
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
  }, [variant]);

  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 size-full", className)} />;
}
