"use client";

// Five-step path with a signal that travels down it as you scroll (inspired by Aceternity
// UI "tracing-beam"). Nothing is pinned, so every step can be read at the visitor's pace.
import { BrainCircuit, Download, ListOrdered, Radar, Target, type LucideIcon } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { cn } from "@/lib/utils";

const steps: { title: string; summary: string; text: string; icon: LucideIcon }[] = [
  { title: "Signal Ingestion", icon: Download, summary: "Collects telemetry from network, apps, cloud, logs, metrics, traces.", text: "EIS ingests events from all your monitoring tools, log aggregators, APM platforms, network devices, and cloud services. Every signal is captured and normalized for unified processing." },
  { title: "AI Correlation Engine", icon: BrainCircuit, summary: "Clusters related events using dependency mapping and topology intelligence.", text: "Our AI engine identifies relationships between events across different systems, services, and infrastructure layers. It understands which services depend on each other and how failures cascade." },
  { title: "Impact Analysis", icon: Target, summary: "Determines business service and user impact in real time.", text: "EIS maps technical events to business services and calculates the blast radius. You instantly know which customers, transactions, or revenue streams are affected by each incident." },
  { title: "Predictive Intelligence", icon: Radar, summary: "Detects anomaly patterns and forecasts potential incidents.", text: "Machine learning models analyze historical patterns and current trends to predict failures before they occur. Proactive alerts give you time to prevent incidents, not just react to them." },
  { title: "Intelligent Prioritization", icon: ListOrdered, summary: "Ranks incidents based on severity, impact, and risk score.", text: "EIS automatically prioritizes incidents using business impact, affected users, SLA risk, and historical resolution data. Your team focuses on what matters most, with intelligent routing and escalation." },
];

export function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 62%", "end 62%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const top = useTransform(progress, [0, 1], ["0%", "100%"]);
  const [reached, setReached] = useState(-1);

  // A step lights up once the signal reaches its marker, in the middle of its row.
  useMotionValueEvent(progress, "change", (v) => setReached(Math.floor(v * steps.length + 0.5) - 1));

  return (
    <section id="how-eis-works" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading eyebrow="Platform Architecture" title="How Scout" accent="EIS Works" description="From raw events to intelligent action in five steps" />

      <ol ref={ref} className="relative mt-20">
        {/* Path, lit portion and travelling signal */}
        <li aria-hidden className="absolute inset-y-0 left-7 w-1 -translate-x-1/2 rounded-full bg-white/10 lg:left-1/2">
          <motion.span style={{ scaleY: progress }} className="from-brand via-accent to-accent-bright absolute inset-0 origin-top rounded-full bg-linear-to-b shadow-[0_0_22px_#22d3ee]" />
          <motion.span style={{ top }} className="absolute left-1/2 size-0">
            <span className="border-accent-bright/70 absolute -top-5 -left-5 size-10 animate-ping rounded-full border-2 motion-reduce:hidden" />
            <span className="bg-accent-bright absolute -top-2.5 -left-2.5 size-5 rounded-full shadow-[0_0_30px_10px_#22d3ee]" />
          </motion.span>
        </li>

        {steps.map((s, i) => {
          const lit = reached >= i;
          const right = i % 2 === 1;
          return (
            <li key={s.title} className={cn("relative flex items-center py-6 pl-20 lg:w-1/2 lg:pl-0", right ? "lg:ml-auto lg:pl-20" : "lg:pr-20")}>
              <span
                className={cn(
                  "absolute top-1/2 left-7 z-10 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border-2 transition-all duration-500",
                  right ? "lg:left-0" : "lg:left-full",
                  lit ? "bg-accent-bright text-ink border-accent-bright scale-110 shadow-[0_0_34px_#22d3ee]" : "bg-ink text-muted border-white/20",
                )}
              >
                <s.icon aria-hidden className="size-6" />
              </span>
              <motion.div
                data-reveal
                initial={{ opacity: 0, x: right ? 90 : -90 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ type: "spring", stiffness: 70, damping: 16 }}
                className="w-full"
              >
                <div className={cn("relative overflow-hidden rounded-3xl border p-7 transition-all duration-500 sm:p-8", lit ? "beam-border border-accent/60 bg-brand/30 shadow-[0_30px_70px_rgb(0_0_0/0.5),0_0_50px_rgb(34_211_238/0.25)]" : "bg-navy-2/80 border-white/10")}>
                  <span aria-hidden className="absolute -top-8 right-2 text-[8rem] leading-none font-extrabold text-white/6">{i + 1}</span>
                  <p className="text-accent text-xs font-bold tracking-[0.25em] uppercase">Step {i + 1}</p>
                  <h3 className="mt-2 text-xl font-extrabold tracking-tight sm:text-2xl">{s.title}</h3>
                  <p className="mt-3 font-semibold text-slate-100">{s.summary}</p>
                  <p className="text-body mt-3 text-[15px] leading-relaxed">{s.text}</p>
                </div>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
