"use client";

// Giant "score reactor" (custom): ticks light and the needle sweeps up to the score.
import { ArrowDown, Check, Clock, Gauge, ShieldCheck, type LucideIcon } from "lucide-react";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { Tilt } from "@/components/ui/tilt";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const SCORE = 97;
const SWEEP = 270; // degrees of the dial
const TICKS = 72;

/** Point on a circle, with 0° at the top. Rounded so server and browser markup match. */
const polar = (radius: number, degrees: number) => {
  const rad = ((degrees - 90) * Math.PI) / 180;
  return [Number((200 + radius * Math.cos(rad)).toFixed(2)), Number((200 + radius * Math.sin(rad)).toFixed(2))];
};

const ticks = Array.from({ length: TICKS + 1 }, (_, i) => {
  const angle = -SWEEP / 2 + (i / TICKS) * SWEEP;
  const major = i % 9 === 0;
  const [x1, y1] = polar(188, angle);
  const [x2, y2] = polar(major ? 164 : 174, angle);
  return { x1, y1, x2, y2, major, at: (i / TICKS) * 100 };
});

const points = ["Single metric for all stakeholders", "Real-time visibility into system health", "Predict and prevent incidents before they occur"];

const satellites: { value: string; label: string; icon: LucideIcon; position: string; delay: string }[] = [
  { value: "97", label: "RI² Score", icon: Gauge, position: "left-0 top-[12%] sm:-left-10", delay: "0s" },
  { value: "99.9%", label: "Uptime", icon: ShieldCheck, position: "right-0 top-[22%] sm:-right-12", delay: "-2s" },
  { value: "15min", label: "Avg MTTR", icon: Clock, position: "bottom-[2%] right-[4%] sm:right-0", delay: "-4s" },
];

/** Each letter flips up into place. CSS driven, so it runs as soon as the page paints. */
function FlipTitle({ text }: { text: string }) {
  const words = text.split(" ").map((word, w, all) => ({ word, start: all.slice(0, w).join("").length }));
  return (
    <h2 className="text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.02] font-black tracking-[-0.04em]">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="[perspective:700px]">
        {words.map(({ word, start }, w) => (
          <span key={word} className={cn("block pb-1 whitespace-nowrap", w === 2 && "drop-shadow-[0_0_34px_rgb(34_211_238/0.6)]")}>
            {[...word].map((letter, i) => (
              <span key={i} className={cn("animate-rise inline-block origin-bottom", w === 2 && gradientText)} style={{ animationDelay: `${(start + i) * 0.045}s` }}>
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h2>
  );
}

export function RpiHero() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden pt-32 pb-20">
      <Heartbeat />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 className="glass beam-border text-accent-bright inline-block rounded-full px-5 py-2 text-sm font-semibold sm:text-base">
            Core Feature - Reliability Intelligence Index
          </h1>
          <div className="mt-8">
            <FlipTitle text="Reliability Intelligence Index" />
          </div>
          <p className="text-soft mt-7 max-w-xl text-lg leading-relaxed">
            A unified, real-time reliability score that transforms complex infrastructure metrics into a single, actionable
            number. <strong className="text-frost">Make faster decisions, prevent incidents,</strong> and prove the value of
            your reliability investments.
          </p>
          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 font-semibold">
                <span className="bg-accent text-ink grid size-6 place-items-center rounded-full shadow-[0_0_16px_#22d3ee]">
                  <Check aria-hidden className="size-4" strokeWidth={3.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <a href="#calculator" className="from-sky-cta to-cyan-cta mt-9 inline-flex items-center gap-2 rounded-full bg-linear-135 px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_30px_rgb(14_165_233/0.45)] transition hover:-translate-y-0.5">
            Try the RI² calculator <ArrowDown aria-hidden className="size-4 motion-safe:animate-bounce" />
          </a>
        </div>
        <Reactor />
      </div>
    </section>
  );
}

/** A heart-monitor trace crossing the whole hero, with sonar rings behind the dial. */
function Heartbeat() {
  const trace = "M0 60H210L228 60L244 22L262 104L282 8L300 60H520L536 44L552 60H800L818 60L834 18L852 108L872 4L890 60H1120L1136 44L1152 60H1440";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_72%_50%,black,transparent_65%)]">
        {[0, 1.3, 2.6].map((delay) => (
          <span key={delay} className="border-accent/50 absolute top-1/2 left-[72%] -mt-72 -ml-72 size-[36rem] animate-ping rounded-full border [animation-duration:4s] motion-reduce:hidden" style={{ animationDelay: `${delay}s` }} />
        ))}
      </div>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-6 h-32 w-full" fill="none">
        <path d={trace} stroke="#22d3ee" strokeOpacity="0.25" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d={trace} pathLength={100} stroke="#73fdff" strokeWidth="3" strokeLinecap="round" strokeDasharray="16 84" className="animate-pulse-line drop-shadow-[0_0_8px_#22d3ee] [animation-duration:5s] motion-reduce:hidden" />
      </svg>
    </div>
  );
}

function Reactor() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = usePrefersReducedMotion();
  const value = useMotionValue(0);
  const [shown, setShown] = useState(0);
  useMotionValueEvent(value, "change", (v) => setShown(v));
  const needle = useTransform(value, (v) => -SWEEP / 2 + (v / 100) * SWEEP);
  const arc = useTransform(value, (v) => (v / 100) * (SWEEP / 360));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, SCORE, { duration: reduceMotion ? 0 : 2.8, delay: reduceMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[34rem]">
      <div aria-hidden className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgb(34_211_238/0.45),transparent_65%)] motion-safe:animate-pulse" />
      <Tilt depth={14}>
        <div className="relative aspect-square">
          <svg aria-hidden viewBox="0 0 400 400" className="absolute inset-0 size-full" fill="none">
            <circle cx="200" cy="200" r="196" fill="#06141e" fillOpacity="0.9" stroke="#73fdff" strokeOpacity="0.3" />
            {ticks.map((t) => (
              <line key={t.at} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke={shown >= t.at ? "#73fdff" : "#ffffff"} strokeOpacity={shown >= t.at ? 1 : 0.14} strokeWidth={t.major ? 4 : 2} strokeLinecap="round" />
            ))}
            <circle cx="200" cy="200" r="146" stroke="#fff" strokeOpacity="0.08" strokeWidth="16" strokeLinecap="round" pathLength={1} strokeDasharray={`${SWEEP / 360} 1`} transform="rotate(135 200 200)" />
            <motion.circle cx="200" cy="200" r="146" stroke="url(#reactor-arc)" strokeWidth="16" strokeLinecap="round" transform="rotate(135 200 200)" style={{ pathLength: arc }} className="drop-shadow-[0_0_12px_#22d3ee]" />
            <defs>
              <linearGradient id="reactor-arc" x1="0" y1="1" x2="1" y2="0">
                <stop stopColor="#0c6983" />
                <stop offset="0.55" stopColor="#22d3ee" />
                <stop offset="1" stopColor="#73fdff" />
              </linearGradient>
            </defs>
          </svg>
          <span aria-hidden className="animate-orbit-fast border-accent/50 absolute inset-[20%] rounded-full border-2 border-dashed [animation-duration:26s]" />
          <span aria-hidden className="animate-orbit-fast border-t-accent-bright absolute inset-[23%] rounded-full border-2 border-transparent [animation-duration:5s] [animation-direction:reverse]" />
          <motion.div aria-hidden className="absolute inset-0" style={{ rotate: needle }}>
            <span className="from-accent-bright absolute top-[10%] left-1/2 h-[15%] w-1.5 -translate-x-1/2 rounded-full bg-linear-to-b to-transparent shadow-[0_0_18px_4px_#22d3ee]" />
          </motion.div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <p className="text-muted max-w-40 text-[11px] font-bold tracking-[0.2em] uppercase">Your team&apos;s RI² score</p>
            <p className={`${gradientText} text-8xl leading-none font-black tracking-tighter tabular-nums drop-shadow-[0_0_30px_rgb(34_211_238/0.7)] sm:text-9xl`}>
              <span aria-hidden>{Math.round(shown)}</span>
              <span className="sr-only">{SCORE}</span>
            </p>
            <p className="text-accent-bright text-xs font-bold tracking-[0.3em] uppercase">RI² score</p>
          </div>
        </div>
      </Tilt>
      {satellites.map((s) => (
        <div key={s.label} className={cn("animate-float bg-navy/92 border-accent/50 absolute flex items-center gap-3 rounded-2xl border py-2.5 pr-5 pl-2.5 shadow-[0_18px_40px_rgb(0_0_0/0.55),0_0_28px_rgb(34_211_238/0.35)] backdrop-blur", s.position)} style={{ animationDelay: s.delay }}>
          <span className="bg-brand text-accent-bright grid size-10 place-items-center rounded-xl">
            <s.icon aria-hidden className="size-5" />
          </span>
          <p className="leading-tight">
            <span className="block text-xl font-extrabold">{s.value}</span>
            <span className="text-muted block text-xs font-semibold">{s.label}</span>
          </p>
        </div>
      ))}
    </div>
  );
}
