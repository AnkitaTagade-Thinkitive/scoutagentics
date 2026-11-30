"use client";

// "3D agent assembly" (custom): one agent is built layer by layer through the four stages.
// Scrolling drives it: the cards and stage stay pinned while each layer arrives in turn,
// and scrolling back removes them again.
import { Blocks, Check, PenTool, Rocket, ShieldCheck, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gradientText, SectionHeading } from "@/components/home/section-heading";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
import { LayerArt } from "./layer-art";

const stages: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Design", text: "Shape each agent's role, behavior, and reasoning on a guided canvas.", icon: PenTool },
  { title: "Build", text: "Assemble agents from modular blocks and orchestrate their workflows.", icon: Blocks },
  { title: "Deploy", text: "Ship to production connected to the tools and data your agents need.", icon: Rocket },
  { title: "Govern", text: "Apply policy, oversight, and traceability across the entire lifecycle.", icon: ShieldCheck },
];

const DONE = stages.length;
/** Equal shares of the scroll: one per stage, plus one for the finished agent. */
const STATES = DONE + 1;

/** Height of a layer in the 3D stack. Layers above the current one lift away to reveal it. */
function layerHeight(layer: number, step: number) {
  if (step === DONE) return layer * 46 - 70;
  return layer * 58 - 110 + (layer > step ? 130 : 0);
}

export function Lifecycle() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const [picked, setPicked] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  // How far through the current stage the visitor has scrolled, for its progress bar.
  const within = useTransform(scrollYProgress, (v) => (v >= 1 ? 1 : (v * STATES) % 1));

  useMotionValueEvent(scrollYProgress, "change", (v) => setScrolled(Math.max(0, Math.min(DONE, Math.floor(v * STATES)))));

  // With reduced motion nothing follows the scroll: the finished agent shows until a stage is chosen.
  const step = reduceMotion ? (picked ?? DONE) : scrolled;
  const done = step === DONE;

  // Clicking a card scrolls to the middle of that stage.
  const select = (i: number) => {
    if (reduceMotion) return setPicked(i);
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / STATES) * (track.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section id="lifecycle" className="mx-auto max-w-7xl scroll-mt-24 px-6 pt-24 pb-12">
      <SectionHeading
        eyebrow="The full lifecycle"
        title="From first build to"
        accent="governed production."
        description="Agent Studio takes every agent through the same governed path — so what you design is what you can trust in production."
      />

      {/* The tall track provides the scrolling distance; its child stays pinned meanwhile. */}
      <div ref={trackRef} className="mt-14 [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:mt-6 [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:h-[450vh]">
      <div className="-mx-3 grid grid-cols-2 items-center gap-2.5 sm:mx-0 sm:gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:sticky [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:top-0 [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:h-dvh [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:content-center [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:pt-20">
        <div className="min-w-0">
          <ol className="relative space-y-2 lg:space-y-3">
            {stages.map((s, i) => {
              const on = step === i;
              const passed = step > i;
              return (
                <li key={s.title} className="relative">
                  {/* Light that connects the stages */}
                  {i < stages.length - 1 && (
                    <span aria-hidden className="absolute top-[4.25rem] left-11 z-10 h-[calc(100%-3.25rem)] w-0.5 bg-white/12 max-lg:hidden">
                      <span className={cn("bg-accent-bright block h-full origin-top shadow-[0_0_12px_#22d3ee] transition-transform duration-700", passed ? "scale-y-100" : "scale-y-0")} />
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => select(i)}
                    aria-current={on ? "step" : undefined}
                    className={cn(
                      "relative flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-2xl border p-2.5 text-left transition-all duration-500 sm:p-4 lg:gap-5 lg:rounded-3xl lg:p-5 short:py-2.5",
                      on ? "border-accent/80 bg-brand/40 shadow-[0_0_48px_rgb(34_211_238/0.32)] lg:translate-x-3" : cn("bg-navy-2/75 hover:border-white/35", passed || done ? "border-accent/45" : "border-white/10"),
                    )}
                  >
                    <span
                      className={cn(
                        "relative z-20 grid size-9 shrink-0 place-items-center rounded-xl border transition-all duration-500 max-sm:hidden lg:size-12 lg:rounded-2xl [&_svg]:size-4 lg:[&_svg]:size-6",
                        on ? "bg-accent-bright text-ink border-accent-bright scale-110 shadow-[0_0_28px_#22d3ee]" : passed || done ? "border-accent bg-brand text-white" : "bg-ink text-muted border-white/15",
                      )}
                    >
                      {passed ? <Check aria-hidden className="size-6" strokeWidth={3} /> : <s.icon aria-hidden className="size-6" />}
                    </span>
                    <span className="min-w-0">
                      <span className="text-accent text-xs font-bold tracking-widest">0{i + 1}</span>
                      <h3 className="text-base font-extrabold tracking-tight sm:text-lg lg:text-xl short:text-lg">{s.title}</h3>
                      <span className={cn("mt-0.5 block text-[11px] leading-snug transition-colors sm:text-[13px] lg:mt-1 lg:text-[15px] lg:leading-relaxed short:mt-0 short:text-[13px] short:leading-snug", on ? "text-slate-100" : "text-body")}>{s.text}</span>
                    </span>
                    {on && !reduceMotion && (
                      <motion.span aria-hidden className="from-brand to-accent-bright absolute inset-x-0 bottom-0 h-1 origin-left bg-linear-to-r" style={{ scaleX: within }} />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <AgentStack step={step} />
      </div>
      </div>
    </section>
  );
}

function AgentStack({ step }: { step: number }) {
  const done = step === DONE;
  const stageRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(1);

  // Scale the 3D agent to the column, so it is never cut off on narrow screens.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setFit(Math.min(1, el.clientWidth / 370, (el.clientHeight - 90) / 460)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const pointer = useMotionValue(0);
  const turn = useSpring(pointer, { stiffness: 80, damping: 18 });
  const rotateZ = useTransform(turn, [-0.5, 0.5], [-72, -18]);
  const label = done ? "Governed production" : stages[step].title;

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        pointer.set((e.clientX - rect.left) / rect.width - 0.5);
      }}
      onPointerLeave={() => pointer.set(0)}
      className="beam-border bg-ink/90 relative h-[27rem] min-w-0 overflow-hidden rounded-2xl lg:rounded-[2rem] border border-white/12 shadow-[0_40px_100px_rgb(0_0_0/0.6),0_0_80px_rgb(34_211_238/0.2)] sm:h-[38rem] [@media(min-height:600px)_and_(prefers-reduced-motion:no-preference)]:h-[min(38rem,calc(100dvh-8rem))]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_65%,rgb(12_105_131/0.6),transparent_65%)]" />
      <div className="absolute inset-x-[-40%] bottom-0 h-1/2 origin-bottom [transform:perspective(500px)_rotateX(62deg)] bg-[linear-gradient(rgb(115_253_255/0.25)_1px,transparent_1px),linear-gradient(90deg,rgb(115_253_255/0.25)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(to_top,black,transparent)]" />

      {/* Current stage name */}
      <div className="absolute inset-x-0 top-3 z-10 px-1.5 text-center lg:top-6">
        <p className="text-muted text-[9px] font-bold tracking-[0.15em] uppercase sm:text-xs sm:tracking-[0.25em]">{done ? "Agent complete" : `Layer ${step + 1} of ${DONE}`}</p>
        <p key={label} className={cn("animate-rise mt-1 text-lg leading-tight font-extrabold tracking-tight text-balance sm:text-2xl lg:text-4xl", done && gradientText)}>
          {label}
        </p>
      </div>

      {/* The stack. Do not add overflow, opacity or filter to these two wrappers: it would flatten the 3D. */}
      <div className="absolute top-[calc(50%+1.75rem)] left-1/2 grid h-[32rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 place-items-center [perspective:1600px]" style={{ scale: fit }}>
        <motion.div className="relative size-60 [transform-style:preserve-3d]" style={{ rotateX: 58, rotateZ }}>
          {/* Floor rings */}
          <div className="absolute -inset-10" style={{ transform: "translateZ(-150px)" }}>
            <span className="animate-orbit-fast border-accent/60 absolute inset-0 rounded-full border-2 border-dashed" />
            <span className="border-accent/30 absolute inset-8 rounded-full border" />
            <span className="absolute inset-14 rounded-full bg-cyan-400/40 blur-2xl" />
          </div>

          {stages.map((s, i) => {
            const built = done || i <= step;
            const on = step === i;
            return (
              <motion.div
                key={s.title}
                className={cn(
                  "absolute inset-0 rounded-3xl border-2 p-3 transition-[border-color,box-shadow,background-color] duration-500",
                  on ? "border-accent-bright bg-[#0a3242]/95 shadow-[0_0_55px_#22d3ee,inset_0_0_30px_rgb(34_211_238/0.45)]" : done ? "border-accent bg-[#0a3242]/70 shadow-[0_0_30px_rgb(34_211_238/0.6)]" : "border-accent/35 bg-[#08222e]/80",
                )}
                initial={false}
                // Layers not yet built wait high above, invisible, then drop into place.
                animate={built ? { z: layerHeight(i, step), opacity: 1 } : { z: layerHeight(i, step) + 220, opacity: 0 }}
                transition={{ type: "spring", stiffness: 110, damping: 15 }}
              >
                <div className={cn("size-full transition-opacity duration-500", on || done ? "opacity-100" : "opacity-45")}>
                  <LayerArt layer={i} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Finished agent: a beam of light through the stack, with shockwaves */}
      <AnimatePresence>
        {done && (
          <motion.div className="pointer-events-none absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.span
              className="via-accent-bright/70 absolute bottom-[16%] left-1/2 w-8 lg:w-16 -translate-x-1/2 bg-linear-to-r from-transparent to-transparent mix-blend-screen blur-md [mask-image:linear-gradient(to_top,black_30%,transparent)]"
              initial={{ height: "0%" }}
              animate={{ height: "76%" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            {[0, 0.6, 1.2].map((delay) => (
              <span key={delay} className="border-accent-bright absolute top-[56%] left-1/2 -mt-12 -ml-12 size-24 lg:-mt-20 lg:-ml-20 lg:size-40 animate-ping rounded-full border-2 [animation-duration:2.2s] motion-reduce:hidden" style={{ animationDelay: `${delay}s` }} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-muted absolute inset-x-0 bottom-4 hidden text-center text-xs lg:block">Move your mouse here to turn the agent</p>
    </div>
  );
}
