"use client";

// Custom canvas: a slowly turning 3D double helix. Each rung is a promise binding two strands.
import { useEffect, useRef } from "react";

export function Helix() {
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

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      const step = 17;
      const amplitude = Math.min(190, height * 0.23);
      for (let i = 0, x = -40; x < width + 40; i++, x += step) {
        const phase = x * 0.0095 + time;
        // The helix runs diagonally across the hero.
        const mid = height * 0.74 - (x / width) * height * 0.38;
        const a = { y: mid + Math.sin(phase) * amplitude, z: Math.cos(phase) };
        const b = { y: mid - Math.sin(phase) * amplitude, z: -Math.cos(phase) };
        if (i % 3 === 0) {
          ctx.strokeStyle = `rgba(34,211,238,${0.14 + Math.abs(a.z) * 0.16})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x, a.y);
          ctx.lineTo(x, b.y);
          ctx.stroke();
          // A bright promise travelling along the rung.
          const t = (time * 0.7 + i * 0.13) % 1;
          ctx.fillStyle = "rgba(230,255,255,0.8)";
          ctx.fillRect(x - 1.5, a.y + (b.y - a.y) * t - 1.5, 3, 3);
        }
        for (const [strand, color] of [[a, "115,253,255"], [b, "56,189,248"]] as const) {
          const depth = (strand.z + 1) / 2; // 0 = far, 1 = near
          ctx.fillStyle = `rgba(${color},${0.18 + depth * 0.72})`;
          ctx.beginPath();
          ctx.arc(x, strand.y, 1.6 + depth * 4.4, 0, Math.PI * 2);
          ctx.fill();
          if (depth > 0.8) {
            ctx.fillStyle = `rgba(${color},0.14)`;
            ctx.beginPath();
            ctx.arc(x, strand.y, 15, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const tick = () => {
      time += 0.011;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ({ width, height } = canvas.getBoundingClientRect());
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />;
}
