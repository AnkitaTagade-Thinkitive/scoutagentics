// The live site's flow diagram, redrawn as an animated pipeline.
import { Activity, BrainCircuit, FileText, RadioTower, Share2, TrendingUp, Waypoints, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";

const sources: { label: string; icon: LucideIcon }[] = [
  { label: "Metrics", icon: Activity },
  { label: "Logs", icon: FileText },
  { label: "Traces", icon: Share2 },
  { label: "Telemetry", icon: RadioTower },
];

const engines: { label: string; icon: LucideIcon }[] = [
  { label: "Correlation Engine", icon: Waypoints },
  { label: "Intelligence Layer", icon: BrainCircuit },
  { label: "Automated Action", icon: TrendingUp },
];

/** A glowing connector: horizontal on wide screens, vertical when stacked. */
function Beam({ delay }: { delay: number }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="h-12 w-full max-lg:mx-auto max-lg:rotate-90 max-lg:max-w-12 lg:flex-1" fill="none">
      <path d="M0 50H100" stroke="#22d3ee" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
      <path d="M0 50H100" pathLength={100} stroke="#73fdff" strokeWidth="6" strokeLinecap="round" strokeDasharray="22 78" className="animate-pulse-line drop-shadow-[0_0_6px_#22d3ee] motion-reduce:hidden" style={{ animationDelay: `${delay}s` }} />
    </svg>
  );
}

export function WhatIs() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="Scientific Foundation" title="What Is" accent="Event Intelligence?" />
      <Reveal className="mx-auto mt-7 grid max-w-5xl gap-5 md:grid-cols-2">
        <p className="text-soft text-lg leading-relaxed">
          Event Intelligence goes beyond traditional monitoring. Instead of generating isolated alerts, EIS correlates
          signals across applications, infrastructure, network, cloud, and business systems to detect patterns, predict
          failures, and recommend actions.
        </p>
        <p className="text-soft text-lg leading-relaxed">
          It transforms raw events into contextual, prioritized, and business-aligned insights. Where monitoring tells you{" "}
          <strong className="text-accent-bright">what happened</strong>, Event Intelligence tells you{" "}
          <strong className="text-accent-bright">why it happened</strong>, what will be impacted, and how to fix it.
        </p>
      </Reveal>

      <div
        role="img"
        aria-label="Metrics, logs, traces and telemetry events flow into a correlation engine, then an intelligence layer, then automated action"
        className="beam-border bg-ink/90 relative mt-14 flex flex-col items-center gap-2 overflow-hidden rounded-[2rem] border border-white/12 p-6 shadow-[0_40px_100px_rgb(0_0_0/0.55),0_0_70px_rgb(34_211_238/0.18)] sm:p-10 lg:flex-row"
      >
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(rgb(115_253_255/0.22)_1px,transparent_1.5px)] bg-[size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
        <div className="relative text-center">
          <div className="grid grid-cols-2 gap-3">
            {sources.map((s, i) => (
              <div key={s.label} className="animate-float bg-navy-2 border-accent/40 flex size-24 flex-col items-center justify-center gap-2 rounded-2xl border shadow-[0_0_24px_rgb(34_211_238/0.25)]" style={{ animationDelay: `${-i * 1.4}s` }}>
                <s.icon className="text-accent-bright size-7" />
                <span className="text-xs font-bold">{s.label}</span>
              </div>
            ))}
          </div>
          <p className="text-muted mt-3 text-sm font-bold tracking-widest uppercase">Events</p>
        </div>

        {engines.map((e, i) => (
          <div key={e.label} className="relative flex w-full flex-col items-center gap-2 lg:contents">
            <Beam delay={-i * 0.85} />
            <div className="relative flex flex-col items-center text-center">
              <span className="relative grid size-32 place-items-center">
                <span className="border-accent-bright/50 absolute inset-1 animate-ping rounded-[2rem] border-2 [animation-duration:2.6s] motion-reduce:hidden" style={{ animationDelay: `${i * 0.85}s` }} />
                <span className="from-brand to-ink border-accent grid size-28 place-items-center rounded-[1.75rem] border-2 bg-linear-150 shadow-[0_0_46px_rgb(34_211_238/0.55)]">
                  <e.icon className="text-accent-bright size-14" strokeWidth={1.3} />
                </span>
              </span>
              <span className="mt-3 w-36 text-base leading-tight font-bold">{e.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
