"use client";

// The page's "scout-engine.log" picture as a terminal that types itself, then gets stamped.
import { Database, Fingerprint, Gauge, Stamp, type LucideIcon } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gradientText, SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type Part = [text: string, color: string];
const dim = "text-slate-400";
const plain = "text-slate-200";
const good = "font-bold text-emerald-400";

// The same lines as the log image on the live page.
const log: Part[][] = [
  [["[INFO] ", "text-cyan-500 font-bold"], ["Initializing Promise Context...", dim]],
  [["[INFO] ", "text-cyan-500 font-bold"], ["Drift_Check: ", plain], ["PASSED", good], [" (0.02% variance)", plain]],
  [["[INFO] ", "text-cyan-500 font-bold"], ["Policy_Guardrails: ", plain], ["ACTIVE", good]],
  [["[WARN] ", "text-amber-400 font-bold"], ["Confidence Score: ", plain], ["94%", "font-bold text-amber-400"], [" (Threshold: 90%)", plain]],
  [["[INFO] ", "text-cyan-500 font-bold"], ["Action Authorized: ", plain], ["scale_service_up", "font-bold text-purple-400"]],
  [["[AUDIT] ", "text-slate-500 font-bold"], ["Hash: recorded to immutable ledger.", dim]],
];
const lengths = log.map((line) => line.reduce((n, [t]) => n + t.length, 0));
const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((a, b) => a + b, 0));
const TOTAL = starts[log.length - 1] + lengths[log.length - 1];

const items: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Metadata Lineage", icon: Database, text: "Full history of every data point used to make a promise." },
  { title: "Traceability Guarantees", icon: Fingerprint, text: "Map any outcome back to the specific agent logic and policy version." },
  { title: "Confidence Indicators", icon: Gauge, text: "Real-time scoring of agent certainty before execution." },
];

function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = usePrefersReducedMotion();
  const [typed, setTyped] = useState(0);
  const shown = reduceMotion ? TOTAL : typed;
  const done = shown >= TOTAL;

  useEffect(() => {
    if (!inView || reduceMotion || done) return;
    const timer = setInterval(() => setTyped((n) => n + 2), 34);
    return () => clearInterval(timer);
  }, [inView, reduceMotion, done]);

  return (
    <div ref={ref} className="beam-border relative overflow-hidden rounded-3xl border border-white/15 bg-[#0f172a] shadow-[0_44px_100px_rgb(0_0_0/0.65),0_0_70px_rgb(34_211_238/0.22)]">
      <div aria-hidden className="flex items-center gap-2 bg-[#1e293b] px-5 py-3.5">
        <span className="size-3.5 rounded-full bg-red-600" />
        <span className="size-3.5 rounded-full bg-yellow-600" />
        <span className="size-3.5 rounded-full bg-green-600" />
        <span className="ml-auto font-mono text-sm text-slate-400">scout-engine.log</span>
      </div>
      <p className="sr-only">Example engine log: {log.map((line) => line.map(([t]) => t).join("")).join(" ")}</p>
      <div aria-hidden className="min-h-[21rem] space-y-4 p-5 font-mono text-[13px] leading-relaxed sm:p-8 sm:text-base">
        {log.map((line, i) => {
          let left = shown - starts[i];
          if (left <= 0) return null;
          return (
            <p key={i} className={cn(i === log.length - 1 && "border-t border-white/10 pt-4")}>
              {line.map(([text, color]) => {
                const part = text.slice(0, Math.max(0, left));
                left -= text.length;
                return <span key={text} className={color}>{part}</span>;
              })}
              {shown < starts[i] + lengths[i] && <span className="bg-accent-bright ml-0.5 inline-block h-4 w-2 animate-pulse align-middle" />}
            </p>
          );
        })}
      </div>
      {done && (
        <motion.div aria-hidden className="border-accent-bright text-accent-bright bg-ink/80 absolute right-5 bottom-5 flex flex-col items-center rounded-2xl border-4 px-4 py-2 shadow-[0_0_40px_rgb(34_211_238/0.6)] sm:right-8" initial={{ scale: reduceMotion ? 1 : 3, rotate: -30, opacity: 0 }} animate={{ scale: 1, rotate: -12, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 17 }}>
          <Stamp className="size-6" />
          <span className="text-lg font-black tracking-wider sm:text-xl">ISO 42001</span>
        </motion.div>
      )}
    </div>
  );
}

export function Compliance() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="ISO 42001 Compliant" title="AI² Model +" accent="ISO Alignment" description="Our governance model isn't an afterthought. It's baked into the core of the Promise Engine, aligning with ISO 42001 AI management standards for total traceability." />
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Terminal />
        <div>
          <h3 className={`${gradientText} text-2xl font-black tracking-tight sm:text-2xl`}>Governed by Design</h3>
          <p className="text-soft mt-4 text-lg leading-relaxed">Every promise the engine makes is logged, lineage-tracked, and mapped to ISO 42001 controls — so compliance teams can trace exactly why an agent acted, not just that it did.</p>
          <ul className="mt-8 space-y-3">
            {items.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 0.14}>
                  <div className="bg-navy-2/85 hover:border-accent flex gap-4 rounded-2xl border border-white/12 p-5 transition hover:translate-x-2 hover:shadow-[0_0_34px_rgb(34_211_238/0.25)]">
                    <span className="bg-brand text-accent-bright grid size-12 shrink-0 place-items-center rounded-xl"><item.icon aria-hidden className="size-6" /></span>
                    <span>
                      <span className="block text-lg font-extrabold">{item.title}</span>
                      <span className="text-body mt-0.5 block text-[15px]">{item.text}</span>
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
