"use client";

// Custom canvas "agent network": drifting nodes, links, travelling signals, cursor links.
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Node = { x: number; y: number; vx: number; vy: number; r: number };
type Signal = { a: Node; b: Node; t: number };

const LINK = 150;
const CURSOR_LINK = 230;

export function ParticleNetwork({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let nodes: Node[] = [];
    let signals: Signal[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const cursor = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ({ width, height } = canvas.getBoundingClientRect());
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(110, Math.round((width * height) / 11000));
      signals = [];
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 0.9,
      }));
      draw();
    };

    const line = (x1: number, y1: number, x2: number, y2: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      const links: [Node, Node][] = [];
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            links.push([a, b]);
            line(a.x, a.y, b.x, b.y, `rgba(34,211,238,${(1 - d / LINK) * 0.35})`);
          }
        }
        const dc = Math.hypot(a.x - cursor.x, a.y - cursor.y);
        if (dc < CURSOR_LINK) line(a.x, a.y, cursor.x, cursor.y, `rgba(115,253,255,${(1 - dc / CURSOR_LINK) * 0.8})`);
        ctx.fillStyle = dc < CURSOR_LINK ? "#73fdff" : "rgba(115,253,255,0.75)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, dc < CURSOR_LINK ? a.r * 1.8 : a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!still && links.length && signals.length < 14 && Math.random() < 0.15) {
        const [a, b] = links[Math.floor(Math.random() * links.length)];
        signals.push({ a, b, t: 0 });
      }
      ctx.shadowColor = "#73fdff";
      ctx.shadowBlur = 12;
      ctx.fillStyle = "#e6ffff";
      for (const s of signals) {
        ctx.beginPath();
        ctx.arc(s.a.x + (s.b.x - s.a.x) * s.t, s.a.y + (s.b.y - s.a.y) * s.t, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }

    const tick = () => {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }
      for (const s of signals) s.t += 0.018;
      signals = signals.filter((s) => s.t < 1);
      draw();
      if (visible) frame = requestAnimationFrame(tick);
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      cursor.x = e.clientX - rect.left;
      cursor.y = e.clientY - rect.top;
    };

    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && !still) frame = requestAnimationFrame(tick);
    });
    watcher.observe(canvas);
    if (!still) window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 size-full", className)} />;
}
