"use client";

// "Vital signs" (custom): a heart monitor trace sweeps across the hero. Each of its four
// beats belongs to one agent, which lights up as the trace reaches it.
import { ArrowRight, Check, Eye, ShieldCheck } from "lucide-react";
import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { DEMO_URL } from "@/data/site";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { agents } from "./agents-data";

const safeguards = [
  { text: "Drafts, not decisions", icon: Check },
  { text: "HIPAA-aware deployment", icon: ShieldCheck },
  { text: "Reviewable output", icon: Eye },
];

const W = 1200;
const BASE = 110;
const SECONDS = 8;
/** Length of the bright pulse, as a percentage of the whole trace. */
const PULSE = 14;
/** One heartbeat in each quarter of the strip, peaking in the middle of it. */
const centres = [150, 450, 750, 1050];
const trace = `M0 ${BASE} ${centres
  .map((c) => `H${c - 70} q12 -22 24 0 H${c - 28} l8 14 l20 -112 l20 142 l13 -44 H${c + 34} q18 -34 36 0`)
  .join(" ")} H${W}`;

export function HcHero() {
  const stripRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stripRef, { amount: 0.4 });
  const reduceMotion = usePrefersReducedMotion();
  const [beat, setBeat] = useState(0);
  const pulses = useRef<(SVGPathElement | null)[]>([]);

  // One clock moves the pulse and lights the agents, so the two cannot drift apart.
  useEffect(() => {
    if (!inView || reduceMotion) return;
    const run = animate(0, 1, {
      duration: SECONDS,
      ease: "linear",
      repeat: Infinity,
      onUpdate: (v) => {
        // The front of the pulse runs from 0 to past the end, so its tail can leave the strip.
        const head = v * (100 + PULSE);
        pulses.current.forEach((p) => p?.setAttribute("stroke-dashoffset", String(PULSE - head)));
        // An agent lights as the front reaches its peak, half way along its quarter.
        const reached = Math.floor((Math.min(100, head) + 12.5) / 25) - 1;
        setBeat((reached + agents.length) % agents.length);
      },
    });
    return () => run.stop();
  }, [inView, reduceMotion]);

  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-12 lg:pt-36">
      <div className="animate-rise mx-auto max-w-5xl text-center">
        <div className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2">
          <span aria-hidden className="size-2 animate-pulse rounded-full bg-emerald-300 shadow-[0_0_10px_#6ee7b7]" />
          <h1 className="text-sm font-semibold tracking-wide">Healthcare AI Agents</h1>
        </div>
        <h2 className="mt-6 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.02] font-extrabold tracking-tight text-balance">
          Healthcare AI Agents <span className={cn(gradientText, "block pb-1")}>Built for Human Oversight</span>
        </h2>
        <h3 className="mt-4 text-lg font-semibold sm:text-xl">Support clinical and revenue workflows with governed AI</h3>
        <p className="text-body mx-auto mt-5 max-w-3xl leading-relaxed sm:text-lg">
          Healthcare teams need more time for patient care, clearer access to clinical data, and more structured administrative work. Scout&apos;s suite covers four workflows, and each agent produces a first pass while{" "}
          <strong className="text-white">clinicians and billing staff make final decisions.</strong>
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href={DEMO_URL} className="from-sky-cta to-cyan-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-7 py-3.5 font-semibold shadow-[0_0_34px_rgb(14_165_233/0.55)] transition hover:-translate-y-0.5">
            Schedule a Healthcare AI Demo <ArrowRight aria-hidden className="size-4" />
          </a>
          <a href="#healthcare-agents" className="glass rounded-full px-7 py-3.5 font-semibold transition hover:-translate-y-0.5">Explore the Four Agents</a>
        </div>
        <ul aria-label="Key safeguards" className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-2">
          {safeguards.map((s) => (
            <li key={s.text} className="text-soft flex items-center gap-2 text-sm font-semibold">
              <s.icon aria-hidden className="size-4 text-emerald-300" /> {s.text}
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-12 max-w-7xl rounded-[2rem] border border-cyan-300/30 bg-[#031019]/90 p-4 shadow-[0_0_100px_rgb(34_211_238/0.2)] sm:p-6">
        <p className="text-accent-soft text-center text-xs font-bold tracking-[0.3em] uppercase">The Healthcare Suite</p>
        <div ref={stripRef} aria-hidden className="relative mt-3 overflow-hidden rounded-2xl bg-black/40 [background-image:linear-gradient(rgb(115_253_255/0.1)_1px,transparent_1px),linear-gradient(90deg,rgb(115_253_255/0.1)_1px,transparent_1px)] [background-size:24px_24px]">
          <svg viewBox={`0 0 ${W} 190`} preserveAspectRatio="none" className="block h-32 w-full sm:h-48" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={trace} stroke="#34d399" strokeOpacity="0.28" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            {/* A short bright run that follows the trace, with a wider soft one behind it. */}
            {[[12, "#6ee7b7", 0.28], [4, "#d1fae5", 1]].map(([width, color, opacity], n) => (
              <path
                key={String(width)}
                ref={(el) => {
                  pulses.current[n] = el;
                }}
                d={trace}
                pathLength={100}
                stroke={String(color)}
                strokeWidth={Number(width)}
                strokeOpacity={Number(opacity)}
                strokeDasharray={`${PULSE} 200`}
                strokeDashoffset={PULSE}
                className="motion-reduce:hidden"
              />
            ))}
          </svg>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {agents.map((a, i) => {
            const on = reduceMotion || beat === i;
            return (
              <li key={a.id}>
                <a href="#healthcare-agents" onClick={() => window.dispatchEvent(new CustomEvent("hc:agent", { detail: i }))} className="relative flex h-full flex-col items-center rounded-2xl border-2 bg-white/[0.03] p-4 text-center transition-[border-color,box-shadow,translate] duration-500 hover:-translate-y-1.5" style={{ borderColor: on ? a.color : "rgb(255 255 255 / 0.12)", boxShadow: on ? `0 0 34px ${a.color}77, inset 0 0 24px ${a.color}22` : "none" }}>
                  <motion.span className="grid size-14 place-items-center rounded-2xl text-slate-950" style={{ background: a.color }} animate={on && !reduceMotion ? { scale: [1, 1.18, 1] } : { scale: 1 }} transition={{ duration: 0.6 }}>
                    <a.icon aria-hidden className="size-7" />
                  </motion.span>
                  <span className="mt-3 text-base leading-tight font-bold">{a.name}</span>
                  <span className="text-muted mt-1 text-sm">{a.short}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="mx-auto mt-4 flex w-fit items-center gap-2.5 rounded-full border border-emerald-300/50 bg-emerald-400/10 px-5 py-2.5 text-center text-sm font-bold">
          <ShieldCheck aria-hidden className="size-5 shrink-0 text-emerald-300" /> Every output is reviewed by a qualified professional
        </p>
      </div>
    </section>
  );
}
