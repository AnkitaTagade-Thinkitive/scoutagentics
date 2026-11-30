"use client";

// Three reasons, each with a large live drawing (all custom).
import { Lock } from "lucide-react";
import { motion } from "motion/react";
import { gradientText, SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const reasons = [
  { label: "Governed Agentic Platforms can deliver", value: "3X–10X operational efficiency gains", art: <Multiplier /> },
  { label: "Governed AI agents provide", value: "Continuous optimization across systems", art: <InfinityLoop /> },
  { label: "AWS + Bedrock enables", value: "Secure, scalable, enterprise-grade deployment", art: <ScalingBlocks /> },
];

export function WhyAssess() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading title="Why" accent="Assess?" />
      <ul className="mt-14 grid gap-6 lg:grid-cols-3">
        {reasons.map((r, i) => (
          <li key={r.value}>
            <Reveal delay={i * 0.14} className="h-full">
              <div className="beam-border glass flex h-full flex-col overflow-hidden rounded-[2rem] transition-transform duration-500 hover:-translate-y-3">
                <div aria-hidden className="relative h-72 bg-[radial-gradient(ellipse_at_50%_100%,rgb(14_165_233/0.45),transparent_70%)]">{r.art}</div>
                <div className="p-7 text-center">
                  <p className="text-muted text-sm font-semibold tracking-wide uppercase">{r.label}</p>
                  <p className={cn(gradientText, "mt-3 pb-1 text-2xl leading-snug font-extrabold sm:text-3xl")}>{r.value}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="text-muted mt-5 text-center text-xs">Drawings illustrate each statement. They are not measured results.</p>
    </section>
  );
}

function Multiplier() {
  return (
    <div className="flex h-full items-end justify-center gap-5 px-8 pt-8 pb-5">
      {[
        { label: "1X", height: "10%", color: "from-slate-600 to-slate-400" },
        { label: "3X", height: "30%", color: "from-sky-700 to-sky-400" },
        { label: "10X", height: "100%", color: "from-cyan-600 to-[#73fdff] shadow-[0_0_40px_#22d3ee]" },
      ].map((bar, i) => (
        <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
          <div className="relative w-full flex-1">
            <motion.span data-reveal initial={{ height: "0%" }} whileInView={{ height: bar.height }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 1.1, delay: 0.3 + i * 0.45, ease: [0.22, 1, 0.36, 1] }} className={cn("absolute inset-x-0 bottom-0 rounded-t-xl bg-gradient-to-t", bar.color)} />
          </div>
          <span className="text-2xl font-black">{bar.label}</span>
        </div>
      ))}
    </div>
  );
}

const LOOP = "M100 60 C75 15 20 15 20 60 S75 105 100 60 S180 15 180 60 S125 105 100 60 Z";

function InfinityLoop() {
  return (
    <svg viewBox="0 0 200 120" className="size-full px-4" fill="none" strokeLinecap="round">
      <path d={LOOP} stroke="#0e4a5e" strokeWidth="14" />
      <path d={LOOP} stroke="#22d3ee" strokeWidth="2" strokeOpacity="0.6" />
      {[0, 1].map((i) => (
        <g key={i}>
          <path d={LOOP} pathLength={100} stroke="#22d3ee" strokeWidth="14" strokeOpacity="0.35" strokeDasharray="22 78" className="animate-pulse-line" style={{ animationDelay: `${-i * 1.3}s` }} />
          <path d={LOOP} pathLength={100} stroke={i ? "#2dd4bf" : "#e0fdff"} strokeWidth="6" strokeDasharray="14 86" className="animate-pulse-line" style={{ animationDelay: `${-i * 1.3 - 0.1}s` }} />
        </g>
      ))}
    </svg>
  );
}

/** Blocks join around the lock one ring at a time, then the cycle repeats. */
function ScalingBlocks() {
  const order = [12, 7, 11, 13, 17, 6, 8, 16, 18, 2, 10, 14, 22, 1, 3, 5, 9, 15, 19, 21, 23, 0, 4, 20, 24];
  return (
    <div className="grid h-full place-items-center">
      <style>{`@keyframes asm-grow { 0% { transform: scale(0); opacity: 0 } 8%, 82% { transform: scale(1); opacity: 1 } 94%, 100% { transform: scale(0.4); opacity: 0 } }`}</style>
      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: 25 }, (_, cell) => {
          const turn = order.indexOf(cell);
          return turn === 0 ? (
            <span key={cell} className="bg-accent-bright text-ink grid size-10 place-items-center rounded-lg shadow-[0_0_34px_#73fdff]">
              <Lock className="size-6" />
            </span>
          ) : (
            <span key={cell} className="size-10 rounded-lg border border-cyan-200/70 bg-gradient-to-br from-cyan-500/70 to-sky-800/70 motion-safe:animate-[asm-grow_6s_ease-out_infinite_both]" style={{ animationDelay: `${turn * 0.11}s` }} />
          );
        })}
      </div>
    </div>
  );
}
