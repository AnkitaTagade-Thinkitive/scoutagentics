"use client";

// Giant lines that light up as each reaches the middle of the screen (custom).
import { Activity, Network, ShieldCheck, Stethoscope, TimerReset, type LucideIcon } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { cn } from "@/lib/utils";

const benefits: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Fewer Outages", text: "Prevent cascading failures with autonomous promise enforcement.", icon: ShieldCheck },
  { title: "Faster SLA", text: "Real-time compliance checks reduce delays in critical workflows.", icon: TimerReset },
  { title: "Autonomous Diagnostics", text: "Agents self-diagnose issues using validated causal links.", icon: Stethoscope },
  { title: "Trustworthy Decisions", text: "Eliminate 'black box' problems with verifiable promise chains.", icon: Activity },
  { title: "Scalable Governance", text: "Manage 10,000+ agents with one unified integrity policy.", icon: Network },
];

function Row({ benefit }: { benefit: (typeof benefits)[number] }) {
  const ref = useRef<HTMLLIElement>(null);
  // Lit while the row is within the middle band of the screen, and stays lit once passed.
  const lit = useInView(ref, { once: true, margin: "0px 0px -42% 0px" });
  const Icon = benefit.icon;

  return (
    <li ref={ref} className="relative overflow-hidden border-b border-white/12">
      <motion.span aria-hidden className="from-brand/80 via-brand/40 absolute inset-0 origin-left bg-linear-to-r to-transparent" initial={false} animate={{ scaleX: lit ? 1 : 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
      <div className="relative grid items-center gap-x-8 gap-y-2 px-3 py-8 sm:px-8 md:grid-cols-[auto_1.35fr_1fr]">
        <span className={cn("grid size-16 place-items-center rounded-2xl border-2 transition-all duration-700", lit ? "bg-accent-bright text-ink border-accent-bright rotate-0 shadow-[0_0_36px_#22d3ee]" : "text-muted -rotate-45 border-white/15")}>
          <Icon aria-hidden className="size-8" />
        </span>
        <h3 className={cn("text-2xl leading-none font-black tracking-tighter transition-all duration-700 sm:text-3xl", lit ? "text-white" : "text-transparent [-webkit-text-stroke:1.5px_rgb(115_253_255/0.45)] motion-reduce:text-white")}>{benefit.title}</h3>
        <p className={cn("text-lg leading-relaxed transition-all duration-700", lit ? "text-soft translate-x-0" : "text-muted md:translate-x-8")}>{benefit.text}</p>
      </div>
    </li>
  );
}

export function Benefits() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="Key Outcomes" title="Benefits for" accent="Enterprise" description="Real business value driven by reliable, promise-based architecture." />
      <ul className="bg-ink/85 mt-14 overflow-hidden rounded-[2rem] border border-white/12 shadow-[0_40px_100px_rgb(0_0_0/0.5)]">
        {benefits.map((b) => <Row key={b.title} benefit={b} />)}
      </ul>
    </section>
  );
}
