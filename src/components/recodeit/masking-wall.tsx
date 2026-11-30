"use client";

// "Masking wall" (custom): example values fly towards the AI and come out the other side
// blacked out. Every value is invented.
import { Cpu, EyeOff, FileText, Pause, Play, ShieldCheck, Sparkles, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const lanes = [
  { raw: "NAME: A. SAMPLE", masked: "NAME: █████████" },
  { raw: "ACCT: 0000-1234", masked: "ACCT: ████-████" },
  { raw: "SALARY: 52,000", masked: "SALARY: ██,███" },
  { raw: "HOST: DEMO-DB01", masked: "HOST: █████████" },
];

const SECONDS = 6;

const approach: { title: string; text: string; icon: LucideIcon; color: string }[] = [
  { title: "Code, logs, and measurable data", text: "Deterministic analysis", icon: FileText, color: "from-cyan-400 to-sky-700" },
  { title: "File masking", text: "Sensitive company information removed first", icon: EyeOff, color: "from-indigo-400 to-indigo-800" },
  { title: "Custom small language models", text: "Targeted explanations and recommendations", icon: Sparkles, color: "from-amber-300 to-orange-600" },
];

export function MaskingWall() {
  const [paused, setPaused] = useState(false);
  const state = { animationPlayState: paused ? "paused" : "running" } as const;

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <style>{`
        @keyframes rc-travel { 0% { left: 0%; transform: translateX(0); opacity: 0 } 8% { opacity: 1 } 92% { opacity: 1 } 100% { left: 100%; transform: translateX(-100%); opacity: 0 } }
        @keyframes rc-wall { 0%, 100% { opacity: .55 } 50% { opacity: 1 } }
      `}</style>
      <Reveal>
        <div className="text-center">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">Our Approach</p>
          <h2 className="mt-4 text-3xl sm:text-[2.75rem] leading-[1.08] font-extrabold tracking-tight text-balance">
            Deterministic analysis. <span className={cn(gradientText, "block pb-1")}>AI assistance with human oversight.</span>
          </h2>
          <p className="text-body mx-auto mt-6 max-w-3xl text-lg leading-relaxed">Analysis is grounded in code, logs, and measurable data, with AI supporting explanations and recommendations.</p>
          <p className="text-body mx-auto mt-3 max-w-3xl text-lg leading-relaxed">File masking removes sensitive company information before AI processing, and custom small language models provide targeted help.</p>
        </div>
      </Reveal>

      {/* The same lane is drawn twice: readable text clipped to the left of the wall, masked text to its right. */}
      <div aria-hidden className="relative mt-12 h-80 overflow-hidden rounded-[2rem] border border-cyan-300/30 bg-[#031019] shadow-[0_0_90px_rgb(34_211_238/0.2)]">
        <span className="text-muted absolute top-4 left-4 flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase sm:left-6">
          <FileText className="size-4" /> Your files
        </span>
        <span className="text-accent-bright absolute top-4 right-4 flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase sm:right-6">
          To the AI <Cpu className="size-4" />
        </span>
        {(["raw", "masked"] as const).map((side) => (
          <div key={side} className="absolute inset-0" style={{ clipPath: side === "raw" ? "inset(0 50% 0 0)" : "inset(0 0 0 50%)" }}>
            {lanes.map((lane, i) => (
              <span
                key={lane.raw}
                className={cn(
                  "absolute box-content w-[16ch] rounded-lg border px-3 py-2 text-center font-mono text-xs font-bold whitespace-nowrap motion-safe:animate-[rc-travel_6s_linear_infinite] motion-safe:opacity-0 sm:text-base",
                  side === "raw" ? "border-amber-300/70 bg-amber-300/15 text-amber-200" : "border-cyan-300/60 bg-cyan-400/12 text-cyan-100",
                  // With reduced motion each side simply lists its own values.
                  side === "raw" ? "motion-reduce:left-4" : "motion-reduce:right-4",
                )}
                style={{ top: `${22 + i * 18}%`, animationDelay: `${-(i * SECONDS) / lanes.length}s`, ...state }}
              >
                {lane[side]}
              </span>
            ))}
          </div>
        ))}
        {/* The wall */}
        <div className="absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-[linear-gradient(transparent,#73fdff_18%,#73fdff_82%,transparent)] shadow-[0_0_50px_16px_rgb(34_211_238/0.55)] motion-safe:animate-[rc-wall_2s_ease-in-out_infinite]" style={state} />
        <span className="bg-accent-bright text-ink absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl shadow-[0_0_50px_#22d3ee] sm:size-20">
          <ShieldCheck className="size-9 sm:size-11" />
        </span>
        <span className="bg-ink absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-cyan-300/50 px-4 py-1 text-xs font-bold whitespace-nowrap">File masking</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
        <p className="text-muted text-center text-xs">Illustration with invented values. It does not show how masking works inside the product.</p>
        <button type="button" onClick={() => setPaused((v) => !v)} className="text-muted flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs hover:text-white motion-reduce:hidden">
          {paused ? <Play aria-hidden className="size-3" /> : <Pause aria-hidden className="size-3" />}
          {paused ? "Resume" : "Pause"}
        </button>
      </div>

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {approach.map((a, i) => (
          <li key={a.title}>
            <Reveal delay={i * 0.12} className="h-full">
              <div className="glass flex h-full flex-col items-center rounded-3xl p-6 text-center transition-transform duration-300 hover:-translate-y-2">
                <span className={cn("grid size-16 place-items-center rounded-2xl bg-gradient-to-br shadow-[0_0_34px_rgb(34_211_238/0.35)]", a.color)}>
                  <a.icon aria-hidden className="size-8" />
                </span>
                <h3 className="mt-5 text-lg leading-snug font-bold">{a.title}</h3>
                <p className="text-body mt-2">{a.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-6 flex w-fit items-center gap-3 rounded-full border border-emerald-300/50 bg-emerald-400/10 px-6 py-3.5 text-center font-bold shadow-[0_0_36px_rgb(110_231_183/0.25)]">
        <ShieldCheck aria-hidden className="size-6 shrink-0 text-emerald-300" />
        Raw company data is never sent to AI.
      </p>
    </section>
  );
}
