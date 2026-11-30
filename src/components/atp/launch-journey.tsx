"use client";

// "Launch sequence" (custom): scrolling flies a rocket through the four moves: pre-flight
// scan, flight plan, governed lift-off and orbit.
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const moves = [
  { title: "Agentic Readiness Assessment", text: "We evaluate your infrastructure and governance to identify high-impact deployment zones.", scene: "Pre-flight scan" },
  { title: "Transformation Roadmap Delivery", text: "You receive a prioritized, data-driven plan with clear deployment sequences tailored to your enterprise.", scene: "Flight plan" },
  { title: "Governed Agent Deployment", text: "Agents are deployed with built-in governance and human oversight from day one.", scene: "Governed lift-off" },
  { title: "Scale & Optimize", text: "Continuously adapts and expands agent capabilities as your maturity grows.", scene: "In orbit" },
];

const PIN_QUERY = "(min-height: 600px) and (prefers-reduced-motion: no-preference)";
/** Progress used to show a chosen move when nothing is pinned. */
const restAt = (i: number) => (i + 0.65) / moves.length;

const round = (n: number) => Number(n.toFixed(2));
const stars = Array.from({ length: 70 }, (_, i) => ({ x: (i * 137.5) % 400, y: (i * 71.3) % 500, r: round(0.5 + (i % 4) * 0.35) }));

export function LaunchJourney() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const progress = useMotionValue(0.08);
  // The spring evens out the jumps of a mouse wheel.
  const smooth = useSpring(progress, { stiffness: 70, damping: 20, mass: 0.6 });
  const p = reduceMotion ? progress : smooth;
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!window.matchMedia(PIN_QUERY).matches) return;
    progress.set(v);
    setStep(Math.max(0, Math.min(moves.length - 1, Math.floor(v * moves.length))));
  });

  const select = (i: number) => {
    const track = trackRef.current;
    if (!track || !window.matchMedia(PIN_QUERY).matches) {
      setStep(i);
      progress.set(restAt(i));
      return;
    }
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / moves.length) * (track.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section id="journey" className="mx-auto max-w-7xl scroll-mt-24 px-6 pt-20 pb-8">
      <SectionHeading
        eyebrow="Your path to agentic readiness"
        title="From digital to agentic —"
        accent="in four governed moves."
        description="ATP prepares your organization to operate confidently in an agentic world, starting with a rigorous assessment of your current capabilities."
      />

      <div ref={trackRef} className="mt-12 [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:mt-4 [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:h-[420vh]">
        <div className="flex flex-col-reverse gap-4 lg:grid lg:grid-cols-2 lg:items-center lg:gap-10 [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:sticky [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:top-0 [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:h-dvh [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:content-center [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:justify-center [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:pt-20">
          <ol className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-3">
            {moves.map((m, i) => {
              const on = step === i;
              return (
                <li key={m.title} className={cn("lg:col-span-1", on && "max-lg:order-last max-lg:col-span-3")}>
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-current={on ? "step" : undefined}
                    className={cn(
                      "flex h-full w-full cursor-pointer items-start gap-4 rounded-2xl border p-3 text-left transition max-lg:justify-center lg:p-5",
                      on ? "border-cyan-300/70 bg-cyan-400/12 shadow-[0_0_36px_rgb(34_211_238/0.25)] max-lg:justify-start" : "border-white/12 bg-white/[0.03] hover:border-white/30",
                    )}
                  >
                    <span className={cn("text-2xl leading-none font-extrabold tabular-nums lg:text-4xl", on ? "text-accent-bright" : "text-white/30")}>0{i + 1}</span>
                    <span className={cn("min-w-0", !on && "max-lg:sr-only")}>
                      <span className="block text-base leading-snug font-bold lg:text-xl">{m.title}</span>
                      <span className="text-body mt-1.5 block text-sm leading-relaxed">{m.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          <RocketScene progress={p} step={step} />
        </div>
      </div>
    </section>
  );
}

function RocketScene({ progress, step }: { progress: MotionValue<number>; step: number }) {
  const rocketY = useTransform(progress, [0, 0.25, 0.5, 0.75, 1], [0, -8, -140, -185, -200]);
  const rocketScale = useTransform(progress, [0, 0.5, 1], [1, 0.9, 0.62]);
  const space = useTransform(progress, [0.2, 0.75], [0, 1]);
  const starsY = useTransform(progress, [0, 1], [-70, 30]);
  const groundY = useTransform(progress, [0.27, 0.65], [0, 230]);
  const flame = useTransform(progress, [0.18, 0.34, 0.8, 0.95], [0, 1, 0.8, 0.35]);
  const route = useTransform(progress, [0.25, 0.5], [0, 1]);
  const boosterY = useTransform(progress, [0.58, 0.82], [0, 260]);
  const boosterOpacity = useTransform(progress, [0.7, 0.82], [1, 0]);

  return (
    <div className="relative mx-auto w-full max-w-[min(520px,calc((100dvh-8rem)*0.8))] max-lg:[@media(min-height:600px)]:max-w-[min(420px,calc((100dvh-21rem)*0.8))]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-cyan-300/35 bg-[linear-gradient(#0c6983,#09222e_70%)] shadow-[0_0_80px_rgb(34_211_238/0.25)]">
        <motion.div aria-hidden className="absolute inset-0 bg-[linear-gradient(#01060c,#06141e_60%,#0b2c3d)]" style={{ opacity: space }} />
        <svg aria-hidden viewBox="0 0 400 500" className="absolute inset-0 size-full" fill="none">
          <motion.g style={{ opacity: space, y: starsY }}>
            {stars.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#e0f7ff" />
            ))}
          </motion.g>

          {/* Motion ignores a plain transformOrigin on SVG parts: use originX/originY with view-box. */}
          {/* Move 2: the flight plan draws itself. */}
          <motion.path d="M200 380 C200 280 110 250 135 180 S270 130 300 62" stroke="#73fdff" strokeWidth="3" strokeLinecap="round" style={{ pathLength: route, opacity: route }} />
          {[[170, 268], [135, 180], [212, 128], [300, 62]].map(([x, y], i) => (
            <motion.g key={i} initial={false} animate={{ opacity: step >= 1 ? 1 : 0, scale: step >= 1 ? 1 : 0 }} transition={{ delay: step >= 1 ? 0.2 + i * 0.12 : 0 }} style={{ transformBox: "view-box", originX: `${x}px`, originY: `${y}px` }}>
              <circle cx={x} cy={y} r="11" fill="#06141e" stroke="#73fdff" strokeWidth="2" />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#73fdff">{i + 1}</text>
            </motion.g>
          ))}

          {/* Move 4: more agents join in orbit. */}
          <motion.g initial={false} animate={{ opacity: step === 3 ? 1 : 0 }} transition={{ duration: 0.6 }}>
            {[70, 108, 146].map((r, ring) => (
              <g key={r} className="animate-sweep" style={{ transformOrigin: "200px 160px", animationDuration: `${9 + ring * 5}s`, animationDirection: ring % 2 ? "reverse" : "normal" }}>
                <circle cx="200" cy="160" r={r} stroke="#73fdff" strokeOpacity="0.3" strokeDasharray="3 6" />
                {Array.from({ length: 2 + ring * 2 }, (_, i) => {
                  const a = (i / (2 + ring * 2)) * Math.PI * 2;
                  return <circle key={i} cx={round(200 + r * Math.cos(a))} cy={round(160 + r * Math.sin(a))} r="6" fill="#22d3ee" stroke="#e0fdff" strokeWidth="1.5" />;
                })}
              </g>
            ))}
          </motion.g>

          {/* Ground and launch pad */}
          <motion.g style={{ y: groundY }}>
            <path d="M0 436 Q200 405 400 436 V500 H0 Z" fill="#06141e" stroke="#22d3ee" strokeOpacity="0.5" />
            <rect x="150" y="410" width="100" height="12" rx="3" fill="#12384b" />
            <path d="M266 420 V270 M286 420 V270 M266 300 H286 M266 340 H286 M266 380 H286 M266 285 L234 285" stroke="#3b6f86" strokeWidth="4" />
          </motion.g>

          <motion.g style={{ y: rocketY, scale: rocketScale, transformBox: "view-box", originX: "200px", originY: "350px" }}>
            <motion.g style={{ opacity: flame }}>
              <path className="animate-flicker" d="M185 412 Q200 505 215 412 Z" fill="#38bdf8" />
              <path d="M191 412 Q200 468 209 412 Z" fill="#f0fdff" />
            </motion.g>
            {/* Lower stage drops away once the agents are deployed. */}
            <motion.g style={{ y: boosterY, opacity: boosterOpacity }}>
              <rect x="181" y="376" width="38" height="34" rx="4" fill="#0c6983" stroke="#73fdff" strokeWidth="1.5" />
              <path d="M181 382 L162 414 L181 408 Z M219 382 L238 414 L219 408 Z" fill="#0ea5e9" />
            </motion.g>
            <path d="M200 268 C222 292 222 322 220 376 H180 C178 322 178 292 200 268 Z" fill="#e8f7fb" />
            <path d="M200 268 C211 280 216 292 218 304 H182 C184 292 189 280 200 268 Z" fill="#22d3ee" />
            <circle cx="200" cy="332" r="12" fill="#0c6983" stroke="#06141e" strokeWidth="3" />
            <rect x="183" y="360" width="34" height="5" fill="#0ea5e9" />
            {/* Move 3: the governance shield travels with the rocket. */}
            <motion.g initial={false} animate={{ opacity: step >= 2 ? 1 : 0, scale: step >= 2 ? 1 : 1.7 }} transition={{ type: "spring", stiffness: 120, damping: 16 }} style={{ transformBox: "view-box", originX: "200px", originY: "332px" }}>
              <ellipse cx="200" cy="332" rx="58" ry="82" fill="#22d3ee" fillOpacity="0.09" stroke="#73fdff" strokeWidth="2.5" />
              <ellipse cx="200" cy="332" rx="68" ry="94" stroke="#73fdff" strokeOpacity="0.45" strokeDasharray="5 7" className="animate-pulse-line" />
            </motion.g>
          </motion.g>

          {/* Move 1: the pre-flight scan line. */}
          {step === 0 && (
            <motion.rect x="140" width="120" height="3" rx="1.5" fill="#73fdff" initial={{ y: 262 }} animate={{ y: [262, 412, 262] }} transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }} className="drop-shadow-[0_0_6px_#73fdff] motion-reduce:hidden" />
          )}
        </svg>

        <motion.p key={step} initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} className="bg-ink/75 absolute top-4 left-4 rounded-full border border-cyan-300/40 px-4 py-1.5 text-xs font-bold tracking-[0.16em] uppercase">
          <span className="text-accent-bright">0{step + 1}</span> · {moves[step].scene}
        </motion.p>
        {/* Altitude meter */}
        <div aria-hidden className="absolute top-14 right-4 bottom-6 w-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div className="from-sky-cta to-accent-bright absolute inset-0 origin-bottom bg-gradient-to-t" style={{ scaleY: progress }} />
        </div>
      </div>
    </div>
  );
}
