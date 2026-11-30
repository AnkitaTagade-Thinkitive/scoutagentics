"use client";

// Interactive honeycomb (custom), echoing the page's "Beehive pattern".
import { BadgeCheck, Bot, Boxes, Cpu, Handshake, Hexagon, Waypoints, type LucideIcon } from "lucide-react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const cells: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "AI-Native Architecture", icon: Cpu, text: "Built from the ground up with AI at its core. Not bolted-on intelligence, but native machine learning that continuously improves with your data, powered by AWS Bedrock and AWS Foundry." },
  { title: "Promise Theory", icon: Handshake, text: "The only Event Intelligence platform built on Promise Theory principles. Ensures autonomous, predictable, and explainable AI decision-making." },
  { title: "RI² Integration", icon: BadgeCheck, text: "Seamlessly integrates with our Reliability Performance Index framework. Translate event intelligence into business-level reliability scores." },
  { title: "Agentic AI Workforce", icon: Bot, text: "Powered by specialized AI agents for correlation, prediction, drift detection, and executive summarization. These agents are graded using our patented Agentic Integrity Index." },
  { title: "Enterprise-Grade Scalability", icon: Boxes, text: "Process millions of events per second without degradation. Proven at enterprise scale with complex, distributed, multi-cloud environments." },
  { title: "Agentic Swarm Intelligence", icon: Waypoints, text: "Powered by a Beehive pattern, Scout replaces rigid API-first orchestration with coordinated AI agents. Specialized agents collaborate, analyze, and execute tasks in parallel. The swarm adapts dynamically to deliver scalable intelligence across complex enterprise workflows." },
];

const HEX = "[clip-path:polygon(50%_0,100%_25%,100%_75%,50%_100%,0_75%,0_25%)]";
// Centres of the six outer cells, in cell widths from the middle: [dx, dy].
const around = [[-0.5, -0.866], [0.5, -0.866], [1, 0], [0.5, 0.866], [-0.5, 0.866], [-1, 0]];
const GRID_W = 3;
const GRID_H = 2 * 0.866 + 1.1547;
const spots = around.map(([dx, dy]) => ({
  left: Number((50 + (dx / GRID_W) * 100).toFixed(3)),
  top: Number((50 + (dy / GRID_H) * 100).toFixed(3)),
}));

export function Hive() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduceMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [hovering, setHovering] = useState(false);

  // The swarm visits each cell in turn until the visitor picks one.
  useEffect(() => {
    if (!inView || held || hovering || reduceMotion) return;
    const timer = setTimeout(() => setActive((a) => (a + 1) % cells.length), 4200);
    return () => clearTimeout(timer);
  }, [active, inView, held, hovering, reduceMotion]);

  const cell = cells[active];

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="Built for Enterprise Scale" title="Built on AI," accent="Designed for Scale" description="Why Scout is the right choice for Event Intelligence" />

      <div ref={ref} onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)} onPointerLeave={() => setHovering(false)} className="mt-14 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative mx-auto w-full max-w-[40rem]" style={{ aspectRatio: `${GRID_W} / ${GRID_H.toFixed(4)}` }}>
          <div aria-hidden className="absolute inset-[12%] rounded-full bg-cyan-400/25 blur-3xl" />
          {/* Centre cell */}
          <div aria-hidden className={cn(HEX, "bg-accent-bright absolute top-1/2 left-1/2 aspect-[0.866] w-[32%] -translate-x-1/2 -translate-y-1/2 p-[3px]")}>
            <div className={cn(HEX, "from-brand to-ink grid size-full place-items-center bg-linear-160")}>
              <span className="relative grid place-items-center">
                <Hexagon className="animate-orbit-fast text-accent-bright/50 absolute size-24 [animation-duration:10s] max-sm:size-14" strokeWidth={0.8} />
                <cell.icon className="text-accent-bright size-12 max-sm:size-7" strokeWidth={1.4} />
              </span>
            </div>
          </div>
          {/* Swarm agents circling between the cells */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <span key={i} aria-hidden className="animate-orbit-fast pointer-events-none absolute inset-0 z-20 motion-reduce:hidden" style={{ animationDuration: `${6 + (i % 4) * 2.5}s`, animationDelay: `${-i * 1.7}s`, animationDirection: i % 2 ? "reverse" : "normal" }}>
              <span className="bg-accent-bright absolute left-1/2 size-2 rounded-full shadow-[0_0_14px_4px_#22d3ee]" style={{ top: `${17 + (i % 3) * 9}%` }} />
            </span>
          ))}
          {cells.map((c, i) => {
            const on = active === i;
            return (
              <button
                key={c.title}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setActive(i);
                  setHeld(true);
                }}
                className={cn("group absolute aspect-[0.866] w-[32%] -translate-x-1/2 -translate-y-1/2 cursor-pointer p-[2px] transition-all duration-500 focus-visible:outline-none", HEX, on ? "bg-accent-bright z-10 scale-[1.07]" : "bg-accent/35 hover:bg-accent focus-visible:bg-white")}
                style={{ left: `${spots[i].left}%`, top: `${spots[i].top}%` }}
              >
                <span className={cn("flex size-full flex-col items-center justify-center gap-2 px-2 transition-colors duration-500", HEX, on ? "bg-linear-160 from-cyan-600 to-[#0a3242]" : "bg-[#08202c] group-hover:bg-[#0c3040]")}>
                  <c.icon aria-hidden className={cn("size-8 transition-transform max-sm:size-5", on ? "scale-110 text-white" : "text-accent")} />
                  <span className="text-center text-xs leading-tight font-bold sm:text-sm">{c.title}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* All six descriptions share one space; only the selected one is shown. */}
        <div className="beam-border bg-ink/90 relative grid rounded-[2rem] border border-white/12 p-8 shadow-[0_30px_80px_rgb(0_0_0/0.55),0_0_60px_rgb(34_211_238/0.2)] sm:p-10">
          {cells.map((c, i) => (
            <article key={c.title} className={cn("[grid-area:1/1] transition-all duration-500", active === i ? "translate-y-0 opacity-100" : "invisible translate-y-5 opacity-0")}>
              <span className="from-accent-bright to-sky-cta text-ink grid size-16 place-items-center rounded-2xl bg-linear-135 shadow-[0_0_34px_#22d3ee]">
                <c.icon aria-hidden className="size-8" />
              </span>
              <h3 className="mt-6 text-2xl font-extrabold tracking-tight">{c.title}</h3>
              <p className="text-soft mt-4 text-lg leading-relaxed">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
