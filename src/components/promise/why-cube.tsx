"use client";

// A turning 3D cube with one benefit per face (custom). The list holds the full text.
import { Network, Repeat, ScanEye, ShieldAlert, type LucideIcon } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const reasons: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Reliability in Distributed Systems", icon: Network, text: "In complex enterprise environments, things break. Promise Theory assumes failure is possible and builds resilience directly into the agent's commitment protocol." },
  { title: "Reduced Ambiguity", icon: ScanEye, text: "Eliminate the 'black box' problem. Every decision is result of a verified promise, making decision chains transparent and logical." },
  { title: "Stable Automation", icon: Repeat, text: "Stop chasing flaky scripts. Promise-based agents self-correct and only proceed when conditions match their reliability guarantees." },
  { title: "Lower Operational Risk", icon: ShieldAlert, text: "By validating intent before action, Scout drastically reduces the risk of hallucinated or unauthorized changes to your infrastructure." },
];

export function WhyCube() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduceMotion = usePrefersReducedMotion();
  // Quarter turns made so far; counting up keeps the cube turning the same way.
  const [turn, setTurn] = useState(0);
  const [held, setHeld] = useState(false);
  const [hovering, setHovering] = useState(false);
  const active = ((turn % 4) + 4) % 4;

  useEffect(() => {
    if (!inView || held || hovering || reduceMotion) return;
    const timer = setTimeout(() => setTurn((t) => t + 1), 4200);
    return () => clearTimeout(timer);
  }, [turn, inView, held, hovering, reduceMotion]);

  const select = (i: number) => {
    setHeld(true);
    // Take the shorter way round.
    setTurn((t) => t + ((((i - active) % 4) + 6) % 4) - 2);
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="Enterprise Grade" title="Why It Matters for" accent="Enterprise IT" description="Traditional automation is fragile. Promise Theory provides the resilience needed for trusted AI at scale." />
      <div ref={ref} onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)} onPointerLeave={() => setHovering(false)} className="mt-14 grid items-center gap-10 lg:grid-cols-2">
        <div aria-hidden className="relative grid h-[22rem] place-items-center overflow-hidden [--half:6.5rem] [perspective:1300px] sm:h-[32rem] sm:[--half:10rem]">
          <div className="absolute bottom-6 h-16 w-72 rounded-[100%] bg-cyan-400/40 blur-2xl" />
          <span className="animate-orbit-fast border-accent/30 absolute size-[19rem] rounded-full border-2 border-dashed [animation-duration:30s] sm:size-[28rem]" />
          <motion.div className="relative size-[calc(var(--half)*2)] [transform-style:preserve-3d]" initial={false} animate={{ rotateX: -14, rotateY: -turn * 90 - 18 }} transition={{ type: "spring", stiffness: 55, damping: 14 }}>
            {reasons.map((r, i) => (
              <div key={r.title} className={cn("absolute inset-0 flex flex-col items-center justify-center gap-5 rounded-3xl border-2 p-4 text-center [backface-visibility:hidden]", active === i ? "border-accent-bright shadow-[0_0_60px_rgb(34_211_238/0.65),inset_0_0_50px_rgb(34_211_238/0.3)]" : "border-accent/50", "bg-linear-160 from-[#0c4a5c] to-[#06141e]")} style={{ transform: `rotateY(${i * 90}deg) translateZ(var(--half))` }}>
                <r.icon className="text-accent-bright size-16 drop-shadow-[0_0_18px_#22d3ee] sm:size-28" strokeWidth={1.1} />
                <span className="text-base leading-tight font-black sm:text-2xl">{r.title}</span>
              </div>
            ))}
            {/* Lid */}
            <div className="border-accent/50 absolute inset-0 rounded-3xl border-2 bg-[#0a3242]" style={{ transform: "rotateX(90deg) translateZ(var(--half))" }} />
          </motion.div>
        </div>
        <ul className="space-y-3">
          {reasons.map((r, i) => (
            <li key={r.title}>
              <button type="button" aria-pressed={active === i} onClick={() => select(i)} className={cn("flex w-full cursor-pointer gap-4 rounded-3xl border p-5 text-left transition-all duration-500", active === i ? "border-accent/80 bg-brand/40 shadow-[0_0_44px_rgb(34_211_238/0.3)] lg:-translate-x-3" : "bg-navy-2/75 border-white/10 hover:border-white/35")}>
                <span className={cn("grid size-12 shrink-0 place-items-center rounded-2xl transition-colors", active === i ? "bg-accent-bright text-ink" : "text-accent bg-white/8")}><r.icon aria-hidden className="size-6" /></span>
                <span>
                  <h3 className="text-lg font-extrabold">{r.title}</h3>
                  <span className="text-body mt-1 block text-[15px] leading-relaxed">{r.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
