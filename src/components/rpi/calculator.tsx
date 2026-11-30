"use client";

// The live calculator rebuilt as a mixing board (custom). Rules live in src/lib/rpi.ts.
import { Calculator, RotateCcw, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { RPI_FACTORS, RPI_MAX, rpiScore, rpiZone, type RpiZone } from "@/lib/rpi";

const zoneColor: Record<RpiZone, string> = { green: "#34d399", orange: "#fbbf24", red: "#f87171" };

// These four are fixed figures on the live page: its sliders do not change them.
const figures = [
  [{ value: "1250", label: "hours per month saved" }, { value: "67%", label: "MTTR Reduction" }],
  [{ value: "$150.0M", label: "annual savings in avoided downtime" }, { value: "77%", label: "Incidents Prevented" }],
];

export function RpiCalculator() {
  const [values, setValues] = useState<number[]>(() => RPI_FACTORS.map(() => 0));
  const score = rpiScore(values);
  const zone = rpiZone(score);
  const color = zoneColor[zone];
  const dirty = values.some(Boolean);
  const setValue = (i: number, v: number) => setValues((all) => all.map((x, j) => (j === i ? v : x)));

  return (
    <section id="calculator" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="text-center">
        <p className="border-accent-bright/40 bg-accent-bright/10 text-accent-bright mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold">
          <Calculator aria-hidden className="size-4" /> Interactive RI² Calculator
        </p>
        <SectionHeading title="Calculate your" accent="RI² Impact" description="See how Scout can transform your reliability metrics and save costs. Adjust the sliders to see real-time results." />
      </div>

      <div className="bg-ink/95 relative mt-14 overflow-hidden rounded-[2rem] border-2 p-5 transition-[border-color,box-shadow] duration-500 sm:p-8" style={{ borderColor: `${color}88`, boxShadow: `0 40px 100px rgb(0 0 0 / 0.6), 0 0 90px ${color}55` }}>
        <div aria-hidden className="absolute -top-40 left-1/2 size-[38rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl transition-colors duration-700" style={{ background: color }} />

        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-extrabold">Your RI² Transformation</h3>
          <span className="flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3.5 py-1 text-sm font-semibold text-emerald-300">
            <span aria-hidden className="size-2 rounded-full bg-emerald-400 motion-safe:animate-pulse" /> Live Results
          </span>
        </div>

        <div className="relative mt-6 grid items-center gap-5 lg:grid-cols-[1fr_1.25fr_1fr]">
          {figures.map((column, c) => (
            <ul key={c} className={`grid grid-cols-2 gap-4 lg:grid-cols-1 ${c ? "lg:order-3" : ""}`}>
              {column.map((f) => (
                <li key={f.label} className="rounded-2xl border border-white/12 bg-white/5 p-5 text-center">
                  <p className="text-3xl font-black tracking-tight sm:text-4xl">{f.value}</p>
                  <p className="text-muted mt-1 text-sm">{f.label}</p>
                </li>
              ))}
            </ul>
          ))}
          <Dial score={score} zone={zone} color={color} />
        </div>

        <p className="relative mx-auto mt-4 flex w-fit items-center gap-2 rounded-full border px-5 py-2 text-lg font-extrabold transition-colors duration-500" style={{ borderColor: color, color }}>
          <TrendingUp aria-hidden className="size-5" /> +{score.toFixed(2)} RI² Score
        </p>

        {/* Wide screens: a board of upright faders. */}
        <div className="relative mt-10 hidden grid-cols-[repeat(13,minmax(0,1fr))] gap-2 rounded-3xl border border-white/10 bg-black/25 px-3 py-6 lg:grid">
          {RPI_FACTORS.map((label, i) => {
            const fill = (values[i] / RPI_MAX) * 100;
            return (
              <div key={label} className="flex flex-col items-center gap-3">
                <output className="rounded-lg border px-1.5 py-1 text-sm font-bold tabular-nums transition-colors" style={{ borderColor: values[i] ? color : "rgb(255 255 255 / 0.15)" }}>
                  {values[i].toFixed(2)}
                </output>
                <div className="relative h-56 w-10">
                  <input
                    type="range" min={0} max={RPI_MAX} step={0.01} value={values[i]} aria-label={label}
                    onChange={(e) => setValue(i, Number(e.target.value))}
                    className="peer absolute inset-0 z-10 size-full cursor-ns-resize opacity-0 [direction:rtl] [writing-mode:vertical-lr]"
                  />
                  {/* The visible fader. The real (transparent) slider above it handles input. */}
                  <div aria-hidden className="peer-focus-visible:ring-accent-bright absolute inset-0 rounded-xl peer-focus-visible:ring-2">
                    <span className="absolute inset-y-0 left-1/2 w-2.5 -translate-x-1/2 rounded-full bg-white/10" />
                    <span className="absolute bottom-0 left-1/2 w-2.5 -translate-x-1/2 rounded-full" style={{ height: `${fill}%`, background: color, boxShadow: `0 0 16px ${color}` }} />
                    <span className="absolute left-1/2 grid h-6 w-9 -translate-x-1/2 translate-y-1/2 place-items-center rounded-md border-2 bg-slate-100 shadow-[0_6px_14px_rgb(0_0_0/0.6)]" style={{ bottom: `${fill}%`, borderColor: color }}>
                      <span className="h-0.5 w-5 rounded bg-slate-500" />
                    </span>
                  </div>
                </div>
                <span className="text-soft text-center text-[11px] leading-tight font-semibold break-words">{label}</span>
              </div>
            );
          })}
        </div>

        {/* Small screens: ordinary horizontal sliders. */}
        <ul className="relative mt-8 grid gap-3 sm:grid-cols-2 lg:hidden">
          {RPI_FACTORS.map((label, i) => (
            <li key={label} className="rounded-2xl border border-white/10 bg-black/25 p-4">
              <label className="flex items-center justify-between gap-3 text-sm font-semibold">
                {label}
                <span className="rounded-lg border border-white/15 px-2 py-0.5 tabular-nums">{values[i].toFixed(2)}</span>
              </label>
              <input type="range" min={0} max={RPI_MAX} step={0.01} value={values[i]} aria-label={label} onChange={(e) => setValue(i, Number(e.target.value))} className="mt-3 h-6 w-full cursor-pointer" style={{ accentColor: color }} />
            </li>
          ))}
        </ul>

        <div className="relative mt-6 flex justify-center">
          <button type="button" disabled={!dirty} onClick={() => setValues(RPI_FACTORS.map(() => 0))} className="flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold hover:bg-white/10 disabled:cursor-default disabled:opacity-40">
            <RotateCcw aria-hidden className="size-4" /> Reset sliders
          </button>
        </div>
      </div>
    </section>
  );
}

function Dial({ score, zone, color }: { score: number; zone: RpiZone; color: string }) {
  // Coloured rim showing where the red, orange and green bands really fall (3/4 circle).
  const bands = [
    { from: 0, to: 93, color: zoneColor.red },
    { from: 93, to: 96.99, color: zoneColor.orange },
    { from: 96.99, to: 100, color: zoneColor.green },
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem] lg:order-2">
      {/* A shockwave each time the score crosses into another colour band. */}
      <motion.span key={zone} aria-hidden className="absolute inset-6 rounded-full border-4" style={{ borderColor: color }} initial={{ scale: 0.8, opacity: 1 }} animate={{ scale: 1.35, opacity: 0 }} transition={{ duration: 1.1, ease: "easeOut" }} />
      <svg aria-hidden viewBox="0 0 200 200" className="size-full" fill="none">
        <g transform="rotate(135 100 100)">
          <circle cx="100" cy="100" r="80" stroke="#fff" strokeOpacity="0.08" strokeWidth="15" pathLength={100} strokeDasharray="75 100" strokeLinecap="round" />
          <circle cx="100" cy="100" r="80" stroke={color} strokeWidth="15" pathLength={100} strokeDasharray={`${score * 0.75} 100`} strokeLinecap="round" className="transition-[stroke-dasharray,stroke] duration-300" style={{ filter: `drop-shadow(0 0 7px ${color})` }} />
          {bands.map((b) => (
            <circle key={b.color} cx="100" cy="100" r="94" stroke={b.color} strokeWidth="3" pathLength={100} strokeDasharray={`0 ${b.from * 0.75} ${(b.to - b.from) * 0.75} 100`} />
          ))}
        </g>
      </svg>
      <motion.div aria-hidden className="absolute inset-0" initial={false} animate={{ rotate: -135 + score * 2.7 }} transition={{ type: "spring", stiffness: 90, damping: 14 }}>
        <span className="absolute top-[8%] left-1/2 h-[17%] w-1.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_16px_4px_rgb(255_255_255/0.7)]" />
      </motion.div>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-4xl font-black tracking-tighter tabular-nums transition-colors duration-500 sm:text-5xl" style={{ color, textShadow: `0 0 30px ${color}` }}>
          {score.toFixed(2)}%
        </p>
        <p className="text-muted mt-1 text-xs font-bold tracking-[0.3em] uppercase">RI² Score</p>
        <p role="status" className="mt-2 rounded-full px-3 py-0.5 text-xs font-bold uppercase" style={{ background: `${color}22`, color }}>
          {zone} zone
        </p>
      </div>
    </div>
  );
}
