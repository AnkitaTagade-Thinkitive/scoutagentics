"use client";

// Custom self-playing walkthrough of the low-code builder, modelled on the real builder
// screen. The typed values are examples, and the panel is labelled as illustrative.
import { Check, LayoutTemplate, Network, Pause, Play, Plug, Sparkles, Workflow, type LucideIcon } from "lucide-react";
import { useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ScrollFillHeading } from "@/components/ui/scroll-fill-heading";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const features: { title: string; text: string; icon: LucideIcon; start: number }[] = [
  { title: "Visual Agent Builder", text: "Design intelligent agents on a guided, low-code canvas — define role, behavior, and reasoning without a blank page.", icon: LayoutTemplate, start: 0 },
  { title: "Tool & Data Integrations", text: "Connect the systems your business already runs on, with governed, permissioned access.", icon: Plug, start: 120 },
  { title: "Workflow Orchestration", text: "Orchestrate multi-step agent workflows that automate real work across tools, data, and teams.", icon: Workflow, start: 165 },
  { title: "Multi-Agent Swarm Design", text: "Build agents that coordinate as a governed swarm, joining Scout's platform agents.", icon: Network, start: 220 },
];

const NAME = "SUPPORT_AGENT_001";
const DESCRIPTION = "Triages new IT incidents, gathers context and routes each one to the right team.";
const END = 300; // timeline length in ticks
const typed = (text: string, t: number, from: number, perTick: number) => text.slice(0, Math.max(0, Math.floor((t - from) * perTick)));

export function BuilderDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduceMotion = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused || reduceMotion) return;
    const interval = setInterval(() => setTick((t) => (t + 1) % END), 55);
    return () => clearInterval(interval);
  }, [inView, paused, reduceMotion]);

  const t = reduceMotion ? END - 1 : tick;
  const active = features.reduce((found, f, i) => (t >= f.start ? i : found), 0);
  const name = typed(NAME, t, 6, 0.8);
  const description = typed(DESCRIPTION, t, 32, 1.4);
  const tools = t >= 135;
  const generating = t >= 165 && t < 220;
  const done = t >= 220;

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-accent mb-4 text-sm font-semibold tracking-[0.25em] uppercase">Design &amp; Build</p>
        <ScrollFillHeading
          parts={[{ text: "If you can fill out a form," }, { text: "you can build an agent.", className: "text-accent" }]}
        />
        <p className="text-body mx-auto mt-6 max-w-3xl text-lg leading-relaxed">
          Agent Studio&apos;s low-code builder guides you the whole way: name your agent, describe what it should do, pick
          a model and tone, connect your tools, and hit generate. No blank page and no engineering degree — just a few
          simple steps from idea to a working agent.
        </p>
      </div>

      <div ref={ref} className="mt-14 grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <ul className="flex flex-col gap-3">
          {features.map((f, i) => (
            <li key={f.title} className="flex-1">
              <button
                type="button"
                aria-pressed={active === i}
                onClick={() => {
                  setPaused(false);
                  setTick(f.start);
                }}
                className={cn(
                  "flex h-full w-full cursor-pointer items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-500",
                  active === i
                    ? "border-accent/70 bg-brand/35 shadow-[0_0_40px_rgb(34_211_238/0.28)]"
                    : "bg-navy-2/60 border-white/10 hover:border-white/30",
                )}
              >
                <span className={cn("grid size-12 shrink-0 place-items-center rounded-xl transition-colors", active === i ? "bg-accent text-ink" : "bg-white/8 text-accent")}>
                  <f.icon aria-hidden className="size-6" />
                </span>
                <span>
                  <h3 className="text-lg font-bold">{f.title}</h3>
                  <span className="text-body mt-1 block text-sm leading-relaxed">{f.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* Decorative replay of the form; the feature list carries the information. */}
        <div className="beam-border bg-ink/90 relative flex flex-col rounded-[2rem] border border-white/12 p-4 shadow-[0_30px_80px_rgb(0_0_0/0.55),0_0_80px_rgb(34_211_238/0.2)] sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 font-bold">
              <Sparkles aria-hidden className="text-accent size-5" /> Agent Builder
              <span className="text-muted rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] font-medium">Illustrative demo</span>
            </p>
            {!reduceMotion && (
              <button type="button" onClick={() => setPaused((v) => !v)} aria-label={paused ? "Play demo" : "Pause demo"} className="cursor-pointer rounded-full border border-white/15 p-2 hover:bg-white/10">
                {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
              </button>
            )}
          </div>

          <div aria-hidden="true" className="relative mt-5 flex flex-1 flex-col">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Agent Name" value={name} placeholder="e.g., SUPPORT_AGENT_001" focus={t >= 6 && t < 32} />
              <Field label="Industry / Area" value={t >= 95 ? "Information Technology" : ""} placeholder="Choose" focus={t >= 90 && t < 100} />
              <div className="sm:col-span-2">
                <Field label="Description" value={description} placeholder="Describe what the agent does…" focus={t >= 32 && t < 90} tall />
              </div>
              <Field label="LLM Provider" value={t >= 105 ? "AWS Bedrock" : ""} placeholder="Choose" focus={t >= 100 && t < 112} />
              <Field label="Task / Personality" value={t >= 117 ? "IT Incident" : ""} placeholder="Choose" focus={t >= 112 && t < 122} />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-muted mr-1 text-xs font-semibold">Tools &amp; Integrations</span>
              <span className={cn("flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-all duration-500", tools ? "border-accent bg-accent/15 text-accent-bright scale-105" : "text-muted border-dashed border-white/25")}>
                {tools ? <Check className="size-3.5" /> : <Plug className="size-3.5" />}
                {tools ? "MCP connected" : "Add MCP"}
              </span>
            </div>
            <div className={cn("relative mt-5 overflow-hidden rounded-xl py-3.5 text-center font-bold transition-all duration-300", t >= 150 ? "from-sky-cta to-cyan-cta bg-linear-135 text-white shadow-[0_0_34px_rgb(34_211_238/0.55)]" : "bg-white/8 text-white/50", t >= 160 && t < 170 && "scale-95")}>
              {generating && <span className="absolute inset-y-0 left-0 bg-white/30" style={{ width: `${((t - 165) / 55) * 100}%` }} />}
              <span className="relative">{generating ? "Generating…" : done ? "Configuration generated" : "Generate Agent Configuration"}</span>
            </div>

            {/* Result: the new agent joins a governed swarm. */}
            <div className={cn("bg-ink/95 absolute inset-0 flex flex-col items-center justify-center rounded-2xl text-center transition-all duration-700", done ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0")}>
              <div className="relative grid size-64 place-items-center">
                <span className="border-accent/50 absolute inset-6 animate-ping rounded-full border-2 [animation-duration:2.4s] motion-reduce:hidden" />
                <span className="border-accent/40 absolute inset-3 rounded-full border border-dashed" />
                <div className="animate-orbit-fast absolute inset-0">
                  {["hadley", "phoebe", "holden", "wendy", "curt", "dana"].map((id, i) => (
                    <Image
                      key={id}
                      src={`/images/agents/${id}.webp`}
                      alt=""
                      width={40}
                      height={40}
                      className="absolute size-10 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_14px_rgb(34_211_238/0.6)]"
                      style={{ left: `${(50 + 44 * Math.cos((i / 6) * Math.PI * 2)).toFixed(2)}%`, top: `${(50 + 44 * Math.sin((i / 6) * Math.PI * 2)).toFixed(2)}%` }}
                    />
                  ))}
                </div>
                <span className="from-accent-bright to-sky-cta text-ink grid size-24 place-items-center rounded-full bg-linear-135 shadow-[0_0_60px_#22d3ee]">
                  <Check className="size-12" strokeWidth={3.5} />
                </span>
              </div>
              <p className="mt-4 text-2xl font-extrabold">{NAME}</p>
              <p className="mt-3 flex flex-wrap justify-center gap-2 px-4">
                {["Guardrails attached", "Owner assigned", "Traceability on"].map((label, i) => (
                  <span key={label} className={cn("border-accent/50 bg-accent/12 text-accent-bright rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-500", t >= 232 + i * 10 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")}>
                    {label}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, placeholder, focus, tall }: { label: string; value: string; placeholder: string; focus: boolean; tall?: boolean }) {
  return (
    <div>
      <p className="text-muted mb-1.5 text-xs font-semibold">{label}</p>
      <div className={cn("rounded-xl border bg-white/5 px-3.5 py-2.5 text-sm transition-all duration-300", tall && "min-h-[4.5rem]", focus ? "border-accent shadow-[0_0_24px_rgb(34_211_238/0.45)]" : "border-white/12")}>
        {value ? <span>{value}</span> : <span className="text-white/35">{placeholder}</span>}
        {focus && <span className="bg-accent-bright ml-0.5 inline-block h-4 w-0.5 animate-pulse align-middle" />}
      </div>
    </div>
  );
}
