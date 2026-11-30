"use client";

// "Why Scout": a card of key capabilities beside the explanation. The card rises into place once,
// then each capability's icon acts out its meaning, one after another. Pointing at a
// capability plays its movement again. Nothing loops.
import { ArrowRight, Eye, FileCheck2, Handshake, Lock, Route, UserCheck, Waypoints, type LucideIcon } from "lucide-react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const capabilities: { label: string; icon: LucideIcon; move: string }[] = [
  { label: "Explainable AI", icon: Eye, move: "blink" },
  { label: "Human-in-the-loop controls", icon: UserCheck, move: "nod" },
  { label: "Policy enforcement", icon: FileCheck2, move: "stamp" },
  { label: "Agent traceability", icon: Route, move: "trace" },
  { label: "Enterprise-grade security", icon: Lock, move: "lock" },
  { label: "Swarm intelligence", icon: Waypoints, move: "swarm" },
  { label: "Built on Promise Theory", icon: Handshake, move: "shake" },
];

/** The first icon waits for the card to arrive; the rest follow at this interval (seconds). */
const FIRST = 0.5;
const BETWEEN = 0.45;

// Each rule moves the whole icon, except "trace" (draws its lines) and "lock" (only the shackle).
const moves = `
@media (prefers-reduced-motion: no-preference) {
  .cap-play { animation: cap-light 1.3s ease-out both; animation-delay: var(--wait); }
  .cap-play svg, .cap-play svg * { animation-delay: var(--wait); animation-duration: 0.9s; animation-timing-function: ease-in-out; animation-fill-mode: both; }
  .cap-blink svg { animation-name: cap-blink; }
  .cap-nod svg { animation-name: cap-nod; }
  .cap-stamp svg { animation-name: cap-stamp; }
  .cap-trace svg * { stroke-dasharray: 64; animation-name: cap-trace; }
  .cap-lock svg path { animation-name: cap-lock; }
  .cap-swarm svg { animation-name: cap-swarm; }
  .cap-shake svg { animation-name: cap-shake; }
}
@keyframes cap-light { 25%, 55% { border-color: var(--color-accent); background-color: rgb(34 211 238 / 0.2); } }
@keyframes cap-blink { 0%, 40%, 70%, 100% { transform: scaleY(1); } 30%, 60% { transform: scaleY(0.12); } }
@keyframes cap-nod { 0%, 100% { transform: translateY(0); } 25%, 65% { transform: translateY(3px); } 45% { transform: translateY(-1px); } }
@keyframes cap-stamp { 0%, 100% { transform: translateY(0) scale(1); } 35% { transform: translateY(-5px) scale(1.18); } 55% { transform: translateY(2px) scale(0.86); } }
@keyframes cap-trace { from { stroke-dashoffset: 64; } to { stroke-dashoffset: 0; } }
@keyframes cap-lock { 0%, 100% { transform: translateY(0); } 30%, 55% { transform: translateY(-3px); } 70% { transform: translateY(0.5px); } }
@keyframes cap-swarm { from { transform: rotate(0); } to { transform: rotate(360deg); } }
@keyframes cap-shake { 0%, 100% { transform: rotate(0); } 20% { transform: rotate(-16deg); } 40% { transform: rotate(12deg); } 60% { transform: rotate(-8deg); } 80% { transform: rotate(4deg); } }
`;

export function WhyScout() {
  const ref = useRef<HTMLUListElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.7 });
  // How often each capability has been pointed at: a new count restarts its movement.
  const [replays, setReplays] = useState<Record<string, number>>({});

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:py-24">
      <style>{moves}</style>
      {/* On small screens the explanation comes first, then the card. */}
      <Reveal className="order-2 lg:order-1">
        {/* One thin, still border on all sides. */}
        <div className="rounded-3xl border border-white/20 bg-linear-to-br from-white/10 via-white/[0.04] to-white/[0.07] p-6 shadow-[0_24px_60px_rgb(0_0_0/0.3)] backdrop-blur-sm sm:p-8">
          <h3 className="text-lg font-bold">Key capabilities</h3>
          <ul ref={ref} className="mt-5 grid gap-x-3 gap-y-4 sm:grid-cols-[1fr_1.1fr]">
            {capabilities.map((c, i) => {
              const again = replays[c.label] ?? 0;
              return (
                <li
                  key={c.label}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setReplays((r) => ({ ...r, [c.label]: (r[c.label] ?? 0) + 1 }))}
                  className="text-soft flex items-center gap-3 text-[15px] transition-colors hover:text-white"
                >
                  <span
                    key={again}
                    aria-hidden
                    className={cn("grid size-9 shrink-0 place-items-center rounded-xl border border-white/25 bg-white/8", seen && `cap-play cap-${c.move}`)}
                    style={{ "--wait": again ? "0s" : `${FIRST + i * BETWEEN}s` } as React.CSSProperties}
                  >
                    <c.icon className="text-accent size-[18px]" strokeWidth={1.9} />
                  </span>
                  {c.label}
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>

      <div className="order-1 lg:order-2">
        <p className="text-muted text-sm font-medium">Why Scout</p>
        <h2 className="mt-5 text-3xl leading-[1.25] font-bold tracking-[-0.035em] sm:text-[2.375rem]">
          <span className="block text-balance">AI without governance creates risk.</span>
          <span className="text-accent block text-balance">AI with governance creates trust.</span>
        </h2>
        <p className="text-body mt-6 max-w-xl leading-relaxed">
          Most AI platforms focus on building agents. Scout focuses on helping organizations build AI they can trust.
        </p>
        <p className="text-body mt-4 max-w-xl leading-relaxed">
          Every Scout solution is built on a governance framework designed to provide transparency, accountability,
          security, and human oversight from day one.
        </p>
        <a href={"/promise-theory"} className="text-accent hover:text-accent-soft group mt-7 inline-flex items-center gap-2 text-[15px] font-semibold">
          Learn about our governance framework
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}
