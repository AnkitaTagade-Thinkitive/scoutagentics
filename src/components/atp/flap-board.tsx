"use client";

// "Departure board" (custom): split-flap tiles clack round to each assessment deliverable.
import { ArrowRight, Check, Pause, Play } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { DEMO_URL } from "@/data/site";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const items = [
  { word: "EVALUATE", text: "Evaluate your current infrastructure, governance, and operational maturity." },
  { word: "DISCOVER", text: "Discover the shadow agents already running across your business." },
  { word: "ASSESS", text: "Assess and rank your highest-value agentic opportunities." },
  { word: "UNCOVER", text: "Uncover gaps in security, compliance, and oversight." },
  { word: "PRIORITIZE", text: "Prioritize deployment opportunities with measurable business value." },
  { word: "BUILD", text: "Build a roadmap for scalable, governed AI adoption." },
];

const SLOTS = Math.max(...items.map((i) => i.word.length));
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const TICK_MS = 65;
const HOLD_MS = 4200;

/** Centres a word on the board, with blank tiles either side. */
const layOut = (word: string) => word.padStart(word.length + Math.floor((SLOTS - word.length) / 2)).padEnd(SLOTS);

export function FlapBoard() {
  const boardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(boardRef, { amount: 0.5 });
  const reduceMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [tick, setTick] = useState(SLOTS + 8);
  const [paused, setPaused] = useState(false);

  // Each tile spins a little longer than the one before it, then settles.
  const settledAt = (slot: number) => 4 + slot;
  const target = layOut(items[active].word);
  const shown = [...target].map((char, slot) => (reduceMotion || tick >= settledAt(slot) ? char : LETTERS[(slot * 7 + tick * 11) % LETTERS.length]));

  useEffect(() => {
    if (tick > settledAt(SLOTS - 1) || reduceMotion) return;
    const timer = setTimeout(() => setTick((t) => t + 1), TICK_MS);
    return () => clearTimeout(timer);
  }, [tick, reduceMotion]);

  const go = (i: number) => {
    setActive(i);
    setTick(0);
  };

  useEffect(() => {
    if (!inView || paused || reduceMotion) return;
    const timer = setTimeout(() => {
      setActive((a) => (a + 1) % items.length);
      setTick(0);
    }, HOLD_MS);
    return () => clearTimeout(timer);
  }, [active, inView, paused, reduceMotion]);

  return (
    <section id="assessment" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <div className="text-center">
        <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase">The Agentic Readiness Assessment</p>
        <h2 className="mx-auto mt-4 max-w-4xl text-3xl sm:text-[2.75rem] leading-[1.08] font-bold tracking-tight text-balance">
          Discover where AI agents can deliver the greatest impact — <span className={gradientText}>safely and at scale.</span>
        </h2>
        <p className="text-body mx-auto mt-6 max-w-3xl leading-relaxed sm:text-lg">
          The future of enterprise operations is agentic. But before deploying AI agents across your organization, you need a clear understanding of your readiness, risks, and highest-value opportunities. The Assessment — the first step of ATP — is a structured, data-driven evaluation of your organization.
        </p>
      </div>

      <div ref={boardRef} className="mt-12 rounded-[2rem] border border-white/15 bg-[#030b12] p-4 shadow-[0_30px_90px_rgb(0_0_0/0.6),inset_0_1px_0_rgb(255_255_255/0.12)] sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-muted text-xs font-bold tracking-[0.22em] uppercase sm:text-sm">What the Assessment Delivers</h3>
          {!reduceMotion && (
            <button type="button" onClick={() => setPaused((v) => !v)} aria-label={paused ? "Resume the board" : "Pause the board"} className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20 hover:bg-white/10">
              {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
            </button>
          )}
        </div>

        <div aria-hidden className="mt-5 grid gap-1 sm:gap-2" style={{ gridTemplateColumns: `repeat(${SLOTS}, minmax(0, 1fr))` }}>
          {shown.map((char, slot) => (
            <div key={slot} className="relative aspect-[3/4.4] [perspective:300px]" style={{ containerType: "inline-size" }}>
              <motion.span
                key={char}
                initial={reduceMotion ? false : { rotateX: -90 }}
                animate={{ rotateX: 0 }}
                transition={{ duration: TICK_MS / 1000, ease: "linear" }}
                className="text-accent-bright absolute inset-0 grid origin-center place-items-center rounded-[14%] bg-[linear-gradient(#16384a_0_49.4%,#02070b_49.4%_50.6%,#0e2736_50.6%)] text-[82cqw] leading-none font-extrabold shadow-[0_4px_10px_rgb(0_0_0/0.6)] [text-shadow:0_0_14px_rgb(34_211_238/0.6)]"
              >
                {char}
              </motion.span>
            </div>
          ))}
        </div>

        <ul className="mt-7 grid gap-2.5 md:grid-cols-2">
          {items.map((item, i) => {
            const on = active === i;
            return (
              <li key={item.word}>
                <button
                  type="button"
                  onClick={() => {
                    go(i);
                    setPaused(true);
                  }}
                  aria-pressed={on}
                  className={cn("relative flex h-full w-full cursor-pointer items-start gap-3 overflow-hidden rounded-xl border p-4 text-left transition", on ? "border-cyan-300/70 bg-cyan-400/12" : "border-white/10 bg-white/[0.03] hover:border-white/30")}
                >
                  <span className={cn("grid size-7 shrink-0 place-items-center rounded-full", on ? "bg-accent text-ink" : "text-accent bg-white/8")}>
                    <Check aria-hidden className="size-4" strokeWidth={3} />
                  </span>
                  <span className={cn("text-sm leading-relaxed sm:text-base", on ? "text-white" : "text-body")}>{item.text}</span>
                  {on && !paused && !reduceMotion && inView && (
                    <motion.span key={active} aria-hidden className="bg-accent-bright absolute inset-x-0 bottom-0 h-0.5 origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: HOLD_MS / 1000, ease: "linear" }} />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-9 text-center">
        <a href={DEMO_URL} className="from-sky-cta to-cyan-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-8 py-4 font-semibold shadow-[0_0_40px_rgb(14_165_233/0.55)] transition hover:-translate-y-0.5">
          Book a Free Assessment <ArrowRight aria-hidden className="size-4" />
        </a>
      </div>
    </section>
  );
}
