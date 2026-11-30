"use client";

// "Coordination circuit" (custom): one domain sends a signal into the ATP core, and the core
// sends it on to every other domain. The traces and tiles light up as it arrives.
import { Activity, Blocks, ChartColumn, Cloud, Coins, Cpu, Ellipsis, Gauge, Package, Pause, Play, Recycle, ShieldCheck, type LucideIcon } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const domains: { name: string; icon: LucideIcon; color: string }[] = [
  { name: "Operational Health", icon: Activity, color: "#73fdff" },
  { name: "Security & Compliance", icon: ShieldCheck, color: "#818cf8" },
  { name: "FinOps", icon: Coins, color: "#34d399" },
  { name: "Cloud", icon: Cloud, color: "#38bdf8" },
  { name: "Lifecycle Management", icon: Recycle, color: "#2dd4bf" },
  { name: "Reporting", icon: ChartColumn, color: "#60a5fa" },
  { name: "SRE", icon: Gauge, color: "#22d3ee" },
  { name: "Product Management", icon: Package, color: "#a78bfa" },
  { name: "Architecture", icon: Blocks, color: "#5eead4" },
  { name: "…and more", icon: Ellipsis, color: "#bae6fd" },
];

/** "…and more" receives signals but never starts one. */
const SOURCES = domains.length - 1;

// The board is drawn in 1000 × 640 units: five tiles above the core and five below it.
const W = 1000;
const H = 640;
const TILE_W = 176;
const TILE_H = 150;
const columns = [100, 300, 500, 700, 900];
const ports = [390, 445, 500, 555, 610];
/** Outer traces turn closest to the core, so no two traces cross. */
const bends = [48, 78, 0, 78, 48];

const tiles = domains.map((_, i) => ({ x: columns[i % 5], y: i < 5 ? TILE_H / 2 + 6 : H - TILE_H / 2 - 6, top: i < 5 }));

/** Each trace runs from the core out to its tile, turning at right angles. */
const traces = tiles.map((t, i) => {
  const port = ports[i % 5];
  const coreEdge = t.top ? 245 : 395;
  const tileEdge = t.top ? t.y + TILE_H / 2 : t.y - TILE_H / 2;
  const bend = t.top ? coreEdge - (bends[i % 5] || 40) : coreEdge + (bends[i % 5] || 40);
  return port === t.x ? `M${port} ${coreEdge} V${tileEdge}` : `M${port} ${coreEdge} V${bend} H${t.x} V${tileEdge}`;
});

const pct = (value: number, of: number) => `${Number(((value / of) * 100).toFixed(3))}%`;

/** 0 = signal travels in, 1 = the core sends it out, 2 = every domain has it. */
type Phase = 0 | 1 | 2;
const DURATION: Record<Phase, number> = { 0: 850, 1: 950, 2: 1900 };
const OUTBOUND_MS = 750;

export function DomainCore() {
  const boardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(boardRef, { amount: 0.3 });
  const reduceMotion = usePrefersReducedMotion();
  const [source, setSource] = useState(3);
  const [phase, setPhase] = useState<Phase>(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || reduceMotion || (phase === 2 && paused)) return;
    const timer = setTimeout(() => {
      if (phase < 2) return setPhase((phase + 1) as Phase);
      setSource((s) => (s + 1) % SOURCES);
      setPhase(0);
    }, DURATION[phase]);
    return () => clearTimeout(timer);
  }, [phase, source, paused, inView, reduceMotion]);

  const choose = (i: number) => {
    if (i >= SOURCES) return;
    setSource(i);
    setPhase(0);
  };

  const from = domains[source];
  const spreading = !reduceMotion && phase > 0;
  const isLit = (i: number) => reduceMotion || i === source || spreading;
  /** Tiles wait for the pulse to reach them before lighting. */
  const arrival = (i: number) => (phase === 1 && i !== source ? `${OUTBOUND_MS}ms` : "0ms");

  const status = reduceMotion
    ? "ATP connects every domain."
    : phase === 0
      ? `${from.name} raises a signal`
      : phase === 1
        ? "ATP shares it across the business"
        : "Every domain agent is in the loop";

  return (
    <section id="agentic-domains" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
      <SectionHeading
        eyebrow="Agents for every area of your company"
        title="Coordinated AI agents across"
        accent="every domain."
        description="ATP delivers enterprise-wide event intelligence plus coordinated AI agents dedicated to every part of your business."
      />

      <div ref={boardRef} className="relative mt-14 overflow-hidden rounded-[2.5rem] border border-cyan-300/30 bg-[#031019] p-4 shadow-[0_0_100px_rgb(34_211_238/0.22)] sm:p-6">
        <div aria-hidden className="absolute inset-0 [background-image:radial-gradient(rgb(115_253_255/0.22)_1.2px,transparent_1.4px)] [background-size:26px_26px]" />
        {/* A wash of the sending domain's colour. */}
        <motion.div aria-hidden className="absolute inset-0" initial={false} animate={{ background: `radial-gradient(circle at 50% 50%, ${from.color}38, transparent 62%)` }} transition={{ duration: 0.6 }} />

        <div className="relative md:aspect-[1000/640]">
          <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full max-md:hidden" fill="none" strokeLinejoin="round" strokeLinecap="round">
            {traces.map((d, i) => (
              <g key={d}>
                <path d={d} stroke="#164a5e" strokeWidth="7" />
                <motion.path d={d} stroke={i === source ? from.color : domains[i].color} strokeWidth="3" initial={false} animate={{ opacity: isLit(i) ? 0.75 : 0 }} transition={{ delay: phase === 1 && i !== source ? OUTBOUND_MS / 1000 : 0, duration: 0.25 }} />
              </g>
            ))}
            {/* Inward pulse from the sender: the path is drawn core-first, so it runs backwards. */}
            {!reduceMotion && phase === 0 && (
              <motion.path key={`in-${source}`} d={traces[source]} pathLength={100} stroke="#fff" strokeWidth="9" strokeDasharray="18 200" initial={{ strokeDashoffset: -100 }} animate={{ strokeDashoffset: 18 }} transition={{ duration: DURATION[0] / 1000, ease: "easeIn" }} style={{ filter: `drop-shadow(0 0 8px ${from.color}) drop-shadow(0 0 16px ${from.color})` }} />
            )}
            {!reduceMotion &&
              phase === 1 &&
              traces.map((d, i) =>
                i === source ? null : (
                  <motion.path key={`out-${source}-${i}`} d={d} pathLength={100} stroke="#fff" strokeWidth="9" strokeDasharray="18 200" initial={{ strokeDashoffset: 18 }} animate={{ strokeDashoffset: -100 }} transition={{ duration: DURATION[1] / 1000, ease: "easeOut" }} style={{ filter: `drop-shadow(0 0 8px ${from.color})` }} />
                ),
              )}
          </svg>

          {/* The core */}
          <div className="relative z-10 mx-auto w-full max-w-sm md:absolute md:top-1/2 md:left-1/2 md:h-[23.4%] md:w-[30%] md:max-w-none md:-translate-x-1/2 md:-translate-y-1/2">
            {spreading && phase === 1 && (
              <motion.span key={`flash-${source}`} aria-hidden initial={{ opacity: 0.9, scale: 1 }} animate={{ opacity: 0, scale: 1.7 }} transition={{ duration: 0.8 }} className="absolute inset-0 rounded-3xl border-4" style={{ borderColor: from.color }} />
            )}
            <div className="beam-border relative flex h-full min-h-24 items-center justify-center gap-3 rounded-3xl bg-[linear-gradient(135deg,#0c6983,#06141e)] px-4 py-3" style={{ boxShadow: `0 0 ${phase === 1 ? 80 : 40}px ${from.color}99`, transition: "box-shadow 0.4s" }}>
              <Cpu aria-hidden className="text-accent-bright size-10 shrink-0 lg:size-14" strokeWidth={1.5} />
              <p className="leading-tight">
                <span className="block text-3xl font-extrabold tracking-wide lg:text-5xl">ATP</span>
                <span className="text-accent-soft block text-[10px] font-semibold tracking-[0.14em] uppercase lg:text-xs">Event intelligence</span>
              </p>
            </div>
          </div>

          <ul className="relative mt-5 grid grid-cols-2 gap-3 md:static md:mt-0 md:block">
            {domains.map((d, i) => {
              const lit = isLit(i);
              const sender = !reduceMotion && i === source;
              const t = tiles[i];
              return (
                <li
                  key={d.name}
                  className="md:absolute md:top-[var(--top)] md:left-[var(--left)] md:h-[var(--h)] md:w-[var(--w)] md:-translate-x-1/2 md:-translate-y-1/2"
                  style={{ "--left": pct(t.x, W), "--top": pct(t.y, H), "--w": pct(TILE_W, W), "--h": pct(TILE_H, H) } as React.CSSProperties}
                >
                  <button
                    type="button"
                    onClick={() => choose(i)}
                    disabled={i >= SOURCES || reduceMotion}
                    aria-pressed={i < SOURCES ? sender : undefined}
                    className={cn(
                      "flex h-full min-h-28 w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 bg-[#07202d] p-2 text-center transition-[border-color,box-shadow,scale] duration-500 enabled:cursor-pointer enabled:hover:scale-105 md:min-h-0",
                      sender && "scale-105",
                    )}
                    style={{
                      borderColor: lit ? d.color : "rgb(255 255 255 / 0.14)",
                      boxShadow: lit ? `0 0 ${sender ? 44 : 22}px ${d.color}${sender ? "cc" : "66"}, inset 0 0 26px ${d.color}33` : "none",
                      transitionDelay: arrival(i),
                    }}
                  >
                    <span className="grid size-11 place-items-center rounded-xl transition-colors duration-500 lg:size-14" style={{ background: lit ? d.color : `${d.color}1f`, color: lit ? "#06141e" : d.color, transitionDelay: arrival(i) }}>
                      <d.icon aria-hidden className="size-6 lg:size-8" />
                    </span>
                    <span className="text-xs leading-tight font-bold sm:text-sm lg:text-base">{d.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <p className="flex min-h-7 items-center gap-2.5 text-center text-base font-bold sm:text-lg">
            <span aria-hidden className="size-3 shrink-0 rounded-full" style={{ background: from.color, boxShadow: `0 0 14px ${from.color}` }} />
            {status}
          </p>
          {!reduceMotion && (
            <button type="button" onClick={() => setPaused((v) => !v)} className="flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold hover:bg-white/10">
              {paused ? <Play aria-hidden className="size-3" /> : <Pause aria-hidden className="size-3" />}
              {paused ? "Resume signals" : "Pause signals"}
            </button>
          )}
        </div>
      </div>
      <p className="text-muted mt-4 text-center text-xs">
        {reduceMotion ? "Illustration of coordination between domain agents." : "Illustration of coordination between domain agents. Choose a domain to send its signal."}
      </p>
    </section>
  );
}
