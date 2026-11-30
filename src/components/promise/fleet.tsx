"use client";

// Character-select style roster for the eight agents (custom).
import { ChartSpline, ChevronRight, Crown, Eye, FlaskConical, Merge, Pause, Play, Radar, Route, Scale, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const fleet: { name: string; role: string; icon: LucideIcon; color: string; text: string; skills: string[] }[] = [
  { name: "The Predictor", role: "Future Forecasting", icon: Radar, color: "#22d3ee", text: "Anticipates network load, reliability risks, and performance bottlenecks up to 48 hours in advance. Helps teams prepare before impact occurs.", skills: ["Predicts failure hotspots and SLA risks", "Forecasts traffic/load patterns using historical baselines", "Recommends preventative actions"] },
  { name: "The Drifter", role: "Drift Detection", icon: Eye, color: "#38bdf8", text: "Identifies slow, subtle configuration drift, dependency mismatch, and reliability erosion across long periods.", skills: ["Highlights config changes that introduce risk", "Detects system mismatches across environments", "Maps drift impact to service reliability"] },
  { name: "The Prophet", role: "Path Health", icon: Route, color: "#818cf8", text: "Predicts optimal routing paths, ISP instability, and upstream provider issues before they degrade experience.", skills: ["Detects high-risk network paths", "Predicts provider failover requirements", "Suggests alternate routing strategies"] },
  { name: "The Blender", role: "Data Correlation", icon: Merge, color: "#2dd4bf", text: "Correlates logs, metrics, events, and traces from disjointed systems into one unified storyline for fast issue identification.", skills: ["Merges cross-tool observability signals", "Builds complete incident context in seconds", "Reduces noise with smart clustering"] },
  { name: "The Trender", role: "Trend Analysis", icon: ChartSpline, color: "#34d399", text: "Analyzes variance, anomaly movement, and KPI drift to detect emerging reliability patterns early.", skills: ["Spots upward/downward trends across services", "Highlights KPI behavior indicating future issues", "Provides insight into performance direction"] },
  { name: "The Bishop", role: "Command & Communication Agent", icon: Crown, color: "#fbbf24", text: "Acts as the central coordinator and communicator across agents, aligning actions, managing escalation, and translating system signals into clear guidance.", skills: ["Orchestrates agent actions and workflows", "Translates signals into clear guidance", "Manages escalation and team communication"] },
  { name: "The Transformer", role: "Synthetic Data & Code Transformation Agent", icon: FlaskConical, color: "#c084fc", text: "Generates synthetic data and transforms code to enable safe testing, simulation, and modernization without impacting production systems.", skills: ["Generates realistic synthetic datasets", "Transforms and modernizes application code", "Enables safe system simulations"] },
  { name: "The Critic", role: "Compliance & Trust Evaluation Agent", icon: Scale, color: "#f472b6", text: "Continuously evaluates agent behavior against ISO 42001 governance and calculates AI² trust scores for transparency and accountability.", skills: ["Monitors ISO 42001 compliance", "Evaluates AI² trust and reliability", "Flags governance and audit risks"] },
];

const number = (i: number) => `Agent 0${i + 1}`;

export function Fleet() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduceMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (!inView || paused || hovering || reduceMotion) return;
    const timer = setTimeout(() => setActive((a) => (a + 1) % fleet.length), 5200);
    return () => clearTimeout(timer);
  }, [active, inView, paused, hovering, reduceMotion]);

  const agent = fleet[active];

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="The Agent Fleet" title="Meet Our" accent="Agents" description="A coordinated team of specialized AI agents, each bound by Promise Theory to specific operational domains." />

      <div ref={ref} onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)} onPointerLeave={() => setHovering(false)} className="mt-14">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {fleet.map((a, i) => {
            const on = active === i;
            return (
              <li key={a.name}>
                <button type="button" aria-pressed={on} onClick={() => { setActive(i); setPaused(true); }} className={cn("bg-ink/90 relative flex h-full w-full cursor-pointer flex-col items-center gap-2 overflow-hidden rounded-2xl border-2 px-2 py-4 transition-all duration-300", on ? "-translate-y-2" : "border-white/12 hover:-translate-y-1 hover:border-white/40")} style={on ? { borderColor: a.color, boxShadow: `0 0 34px ${a.color}99, inset 0 0 28px ${a.color}44` } : undefined}>
                  <a.icon aria-hidden className="size-9" style={{ color: a.color }} strokeWidth={1.5} />
                  <span className="text-center text-xs leading-tight font-bold">{a.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="bg-ink/94 relative mt-5 grid overflow-hidden rounded-[2rem] border-2 transition-[border-color,box-shadow] duration-500" style={{ borderColor: `${agent.color}99`, boxShadow: `0 40px 100px rgb(0 0 0 / 0.6), 0 0 80px ${agent.color}44` }}>
          <AnimatePresence initial={false}>
            <motion.span key={agent.name} aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(circle at 20% 50%, ${agent.color}44, transparent 55%)` }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} />
          </AnimatePresence>
          {/* All eight dossiers share one space, so the panel never changes height. */}
          {fleet.map((a, i) => {
            const on = active === i;
            return (
              <article key={a.name} className={cn("relative grid gap-8 p-7 [grid-area:1/1] sm:p-10 lg:grid-cols-[0.8fr_1.2fr]", on ? "visible" : "invisible")}>
                <div aria-hidden className={cn("relative grid min-h-64 place-items-center transition-all duration-700", on ? "scale-100 opacity-100" : "scale-75 opacity-0")}>
                  <span className="animate-sweep absolute size-60 rounded-full motion-reduce:hidden" style={{ background: `conic-gradient(from 0deg, transparent 0 70%, ${a.color}77 99.5%, transparent)` }} />
                  <span className="animate-orbit-fast absolute size-60 rounded-full border-2 border-dashed" style={{ borderColor: `${a.color}88` }} />
                  <span className="absolute size-44 rounded-full border" style={{ borderColor: `${a.color}55` }} />
                  <span className="relative grid size-32 place-items-center rounded-[2rem] border-2 bg-[#06141e]" style={{ borderColor: a.color, boxShadow: `0 0 54px ${a.color}` }}>
                    <a.icon className="size-16" style={{ color: a.color }} strokeWidth={1.2} />
                  </span>
                  <span className="absolute bottom-0 h-8 w-48 rounded-[100%] blur-xl" style={{ background: a.color, opacity: 0.55 }} />
                </div>
                <div className={cn("transition-all delay-100 duration-700", on ? "translate-x-0 opacity-100" : "translate-x-14 opacity-0")}>
                  <p className="font-mono text-sm font-bold tracking-[0.3em] uppercase" style={{ color: a.color }}>{number(i)}</p>
                  <h3 className="mt-2 text-2xl font-black tracking-tighter sm:text-3xl">{a.name}</h3>
                  <p className="mt-2 text-sm font-bold tracking-widest text-slate-300 uppercase">{a.role}</p>
                  <p className="text-soft mt-4 text-lg leading-relaxed">{a.text}</p>
                  <p className="mt-6 text-xs font-black tracking-[0.3em] uppercase" style={{ color: a.color }}>Capabilities</p>
                  <ul className="mt-3 space-y-2">
                    {a.skills.map((skill) => (
                      <li key={skill} className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 font-semibold">
                        <ChevronRight aria-hidden className="mt-0.5 size-5 shrink-0" style={{ color: a.color }} /> {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
        {!reduceMotion && (
          <button type="button" onClick={() => setPaused((v) => !v)} className="text-muted mx-auto mt-5 flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs hover:text-white">
            {paused ? <Play aria-hidden className="size-3" /> : <Pause aria-hidden className="size-3" />}
            {paused ? "Resume roster" : "Pause roster"}
          </button>
        )}
      </div>
    </section>
  );
}
