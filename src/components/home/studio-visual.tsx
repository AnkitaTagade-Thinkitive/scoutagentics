"use client";

// Live workflow canvas for the Agent Studio card (custom, decorative): an agent moves
// through the four lifecycle stages, then a governance boundary closes around the flow.
import { Blocks, Check, MousePointer2, PenTool, Rocket, ShieldCheck, type LucideIcon } from "lucide-react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const nodes: { label: string; icon: LucideIcon; x: number; y: number }[] = [
  { label: "Design", icon: PenTool, x: 17, y: 32 },
  { label: "Build", icon: Blocks, x: 39, y: 70 },
  { label: "Deploy", icon: Rocket, x: 61, y: 32 },
  { label: "Govern", icon: ShieldCheck, x: 83, y: 70 },
];

/** Smooth connector between two nodes, in the 0-100 coordinate space of the canvas. */
const wire = (i: number) => {
  const a = nodes[i];
  const b = nodes[i + 1];
  const mid = (a.x + b.x) / 2;
  return `M${a.x} ${a.y}C${mid} ${a.y} ${mid} ${b.y} ${b.x} ${b.y}`;
};

const DONE = nodes.length;

export function StudioVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduceMotion = usePrefersReducedMotion();
  const [current, setCurrent] = useState(0);
  const step = reduceMotion ? DONE : current;
  const done = step === DONE;

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const timer = setTimeout(() => setCurrent((s) => (s === DONE ? 0 : s + 1)), current === DONE ? 2600 : 1500);
    return () => clearTimeout(timer);
  }, [current, inView, reduceMotion]);

  const cursor = nodes[Math.min(step, DONE - 1)];

  return (
    <div ref={ref} aria-hidden="true" className="relative h-72 overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgb(99_102_241/0.28),transparent_72%)] sm:h-80">
      <div className="absolute inset-0 bg-[radial-gradient(rgb(165_180_252/0.35)_1px,transparent_1.5px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)]" />

      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
        {nodes.slice(0, -1).map((n, i) => (
          <g key={n.label}>
            <path d={wire(i)} stroke="#a5b4fc" strokeOpacity="0.28" strokeWidth="2" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
            {/* The wire lights up once the agent has moved past it. */}
            <path d={wire(i)} pathLength={1} stroke="#73fdff" strokeWidth="1" strokeDasharray="1" className="transition-all duration-700" style={{ strokeDashoffset: step > i ? 0 : 1, opacity: step > i ? 1 : 0 }} />
            {step > i && <path d={wire(i)} pathLength={100} stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="7 93" className="animate-pulse-line drop-shadow-[0_0_2px_#73fdff] motion-reduce:hidden" />}
          </g>
        ))}
      </svg>

      {nodes.map((n, i) => {
        const reached = step >= i;
        const here = step === i;
        return (
          <div key={n.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
            <div className={cn("relative flex flex-col items-center gap-2 transition-transform duration-500", here && "scale-[1.18]")}>
              {here && <span className="border-accent-bright absolute top-0 size-16 animate-ping rounded-2xl border-2" />}
              <span
                className={cn(
                  "relative grid size-16 place-items-center rounded-2xl border-2 transition-all duration-500",
                  reached ? "border-accent-bright bg-linear-135 from-indigo-500/80 to-cyan-600/70 text-white shadow-[0_0_34px_rgb(34_211_238/0.65)]" : "bg-navy-2/95 border-indigo-300/25 text-indigo-300/60",
                )}
              >
                <n.icon className="size-7" />
                {reached && !here && (
                  <span className="bg-accent-bright text-ink absolute -top-2 -right-2 grid size-5 place-items-center rounded-full">
                    <Check className="size-3.5" strokeWidth={4} />
                  </span>
                )}
              </span>
              <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold transition-colors", here ? "bg-accent-bright text-ink" : reached ? "text-frost" : "text-muted")}>
                {n.label}
              </span>
            </div>
          </div>
        );
      })}

      <MousePointer2
        className={cn("fill-frost text-ink absolute z-10 size-7 drop-shadow-[0_4px_8px_rgb(0_0_0/0.6)] transition-all duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]", done && "opacity-0")}
        style={{ left: `calc(${cursor.x}% + 18px)`, top: `calc(${cursor.y}% - 4px)` }}
      />

      {/* Governance boundary */}
      <div className={cn("border-accent-bright absolute inset-3 rounded-3xl border-2 shadow-[0_0_40px_rgb(34_211_238/0.45),inset_0_0_40px_rgb(34_211_238/0.25)] transition-all duration-700", done ? "scale-100 opacity-100" : "scale-105 opacity-0")} />
    </div>
  );
}
