"use client";

// "Alert storm" (custom): example alerts pile up faster than anyone could read them.
import { AlertTriangle, BellRing, Hourglass, TimerReset, Unplug, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ScrollFillHeading } from "@/components/ui/scroll-fill-heading";
import { Reveal } from "@/components/ui/reveal";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const problems: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Too Many Alerts", text: "Thousands of disconnected alerts create alert fatigue. Teams spend more time filtering noise than solving problems.", icon: BellRing },
  { title: "No Context", text: "Events lack dependency and business impact mapping. You see symptoms but not the underlying cause or blast radius.", icon: Unplug },
  { title: "Slow Root Cause Detection", text: "Teams manually correlate data across tools. Root cause analysis takes hours instead of minutes, extending MTTR dramatically.", icon: Hourglass },
  { title: "Reactive Operations", text: "Issues are resolved after impact, not before. No predictive intelligence means constant firefighting and customer-facing incidents.", icon: TimerReset },
];

const samples = ["CPU threshold exceeded", "Latency spike detected", "Disk usage warning", "Service unreachable", "Error rate rising", "Packet loss detected", "Memory pressure high", "Health check failed"];
const VISIBLE = 11;
/** Fixed pseudo-random offsets, so each alert lands at a slightly different spot. */
const offset = (id: number) => ({ x: ((id * 47) % 29) - 14, tilt: ((id * 31) % 13) - 6 });

export function AlertStorm() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduceMotion = usePrefersReducedMotion();
  const [latest, setLatest] = useState(VISIBLE - 1);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const timer = setInterval(() => setLatest((n) => n + 1), 480);
    return () => clearInterval(timer);
  }, [inView, reduceMotion]);

  const alerts = Array.from({ length: VISIBLE }, (_, i) => latest - i);

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">
      <div aria-hidden className="absolute inset-x-0 top-0 mx-auto h-[36rem] max-w-4xl rounded-full bg-[radial-gradient(ellipse,rgb(248_113_113/0.2),transparent_68%)]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <p className="text-risk mb-5 text-sm font-semibold tracking-[0.25em] uppercase">The Problem</p>
        <ScrollFillHeading parts={[{ text: "The Problem With" }, { text: "Traditional Monitoring", className: "text-risk" }]} />
        <p className="text-body mt-6 text-lg">Disconnected alerts create more problems than they solve.</p>
      </div>

      <div className="relative mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div ref={ref} aria-hidden="true" className="border-risk/40 bg-ink/90 relative min-h-[30rem] overflow-hidden rounded-[2rem] border shadow-[0_0_70px_rgb(248_113_113/0.25),inset_0_0_80px_rgb(248_113_113/0.14)]">
          <div className="animate-flicker absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(248_113_113/0.3),transparent_60%)]" />
          <p className="text-muted absolute top-4 right-5 z-20 text-[11px] font-semibold tracking-widest uppercase">Illustrative alerts</p>
          <div className="absolute inset-x-6 top-12">
            <AnimatePresence initial={false}>
              {alerts.map((id, depth) => {
                const { x, tilt } = offset(id);
                return (
                  <motion.div
                    key={id}
                    className="border-risk/60 absolute inset-x-0 flex items-center gap-3 rounded-2xl border bg-[#2a1520] p-3.5 shadow-[0_10px_30px_rgb(0_0_0/0.55),0_0_22px_rgb(248_113_113/0.3)]"
                    style={{ zIndex: VISIBLE - depth }}
                    initial={{ y: -90, x: x * 4, rotate: tilt * 3, scale: 1.15, opacity: 0 }}
                    animate={{ y: depth * 36, x, rotate: tilt * Math.min(1, depth / 2), scale: 1, opacity: 1 - depth * 0.075 }}
                    exit={{ y: VISIBLE * 40, opacity: 0, rotate: tilt * 4 }}
                    transition={{ type: "spring", stiffness: 210, damping: 22 }}
                  >
                    <span className="bg-risk/25 grid size-9 shrink-0 place-items-center rounded-xl text-red-300">
                      <AlertTriangle className="size-5" />
                    </span>
                    <span className="text-sm font-bold text-red-100">{samples[Math.abs(id) % samples.length]}</span>
                    <span className="bg-risk ml-auto size-2.5 rounded-full shadow-[0_0_10px_#f87171] motion-safe:animate-pulse" />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
          <div className="from-ink absolute inset-x-0 bottom-0 z-20 h-24 bg-linear-to-t to-transparent" />
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {problems.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.12} className="h-full">
                <div className="group bg-navy-2/90 border-risk/25 hover:border-risk relative h-full overflow-hidden rounded-3xl border p-7 transition duration-300 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgb(0_0_0/0.5),0_0_44px_rgb(248_113_113/0.35)]">
                  <span className="bg-risk/15 text-risk grid size-14 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <p.icon aria-hidden className="size-7" />
                  </span>
                  <h3 className="mt-6 text-lg font-bold">{p.title}</h3>
                  <p className="text-body mt-3 text-[15px] leading-relaxed">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
