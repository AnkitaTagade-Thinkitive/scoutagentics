"use client";

// The introduction, with a drag-to-compare stage (custom): one chatbot on one side, agents
// working across the business on the other. The scene is an illustration.
import { Bot, ChevronsLeftRight, MessageSquare } from "lucide-react";
import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const areas = [
  { name: "Finance", x: 16, y: 24 }, { name: "Operations", x: 50, y: 14 }, { name: "Support", x: 84, y: 24 },
  { name: "Security", x: 84, y: 76 }, { name: "Engineering", x: 50, y: 86 }, { name: "HR", x: 16, y: 76 },
];

export function BeyondChatbots() {
  const stageRef = useRef<HTMLDivElement>(null);
  const seen = useInView(stageRef, { once: true, amount: 0.6 });
  const reduceMotion = usePrefersReducedMotion();
  /** How much of the stage, from the left, still shows the chatbot. */
  const [split, setSplit] = useState(78);
  const touched = useRef(false);

  // A first sweep shows that the divider moves.
  useEffect(() => {
    if (!seen || reduceMotion || touched.current) return;
    const sweep = animate(78, 34, { duration: 2.2, delay: 0.4, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => !touched.current && setSplit(v) });
    return () => sweep.stop();
  }, [seen, reduceMotion]);

  return (
    <section id="welcome" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <h2 className="text-center text-3xl sm:text-[2.75rem] font-extrabold tracking-tight text-balance">Welcome to Scout Assessment</h2>
        <p className="text-body mx-auto mt-6 max-w-4xl text-center leading-[1.8] sm:text-lg">
          If you&apos;ve started exploring AI but are unsure how to scale beyond chatbots into real operational transformation, Scout provides a structured path forward. Our{" "}
          <strong className="text-white">Agentic Transformation Assessment</strong>, delivered over 6 weeks, evaluates your entire enterprise across{" "}
          <strong className="text-accent-bright">73 capability domains</strong> to determine where AI agents can be best utilized for your business. We benchmark your current state and deliver a{" "}
          <strong className="text-white">step-by-step roadmap to an Agentic Enterprise</strong>, built natively on <strong className="text-white">AWS Bedrock, Lambda, S3, and modern cloud architectures</strong>.
        </p>
      </Reveal>

      {/* The two captions sit outside the picture so they never cover it. */}
      <div aria-hidden className="mt-12 flex items-end justify-between gap-4 text-base leading-tight font-extrabold sm:text-2xl">
        <span className="text-muted">Chatbots only</span>
        <span className={cn(gradientText, "text-right")}>Real operational transformation</span>
      </div>
      <div ref={stageRef} className="relative mt-3 aspect-[4/5] overflow-hidden rounded-[2rem] border border-cyan-300/40 shadow-[0_0_90px_rgb(34_211_238/0.25)] select-none sm:aspect-[16/9]">
        {/* Underneath: agents across the business. */}
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#0c6983,#09222e_60%,#041019)]">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none">
            {areas.map((a, i) => {
              const next = areas[(i + 1) % areas.length];
              return (
                <g key={a.name}>
                  <path d={`M50 50 L${a.x} ${a.y} L${next.x} ${next.y}`} stroke="#73fdff" strokeOpacity="0.35" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                  <path d={`M50 50 L${a.x} ${a.y}`} pathLength={100} stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="12 88" className="animate-pulse-line motion-reduce:hidden" style={{ animationDelay: `${-i * 0.4}s` }} />
                </g>
              );
            })}
          </svg>
          {areas.map((a) => (
            <span key={a.name} className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1" style={{ left: `${a.x}%`, top: `${a.y}%` }}>
              <span className="from-sky-cta to-cyan-cta grid size-11 place-items-center rounded-2xl bg-gradient-to-br shadow-[0_0_30px_#22d3ee] sm:size-16">
                <Bot className="size-6 sm:size-8" />
              </span>
              <span className="bg-ink/80 rounded-full px-2.5 py-0.5 text-[10px] font-bold sm:text-xs">{a.name}</span>
            </span>
          ))}
          <span className="bg-accent-bright text-ink absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-[0_0_60px_#73fdff] sm:size-24">
            <Bot className="size-9 sm:size-12" />
          </span>
        </div>

        {/* On top: a lone chatbot, cut off at the divider. */}
        <div aria-hidden className="absolute inset-0 bg-[#10161b]" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <div className="absolute inset-0 grid place-items-center">
            <div className="w-[min(78%,22rem)] rounded-2xl border border-white/15 bg-white/5 p-4 grayscale">
              <p className="text-muted flex items-center gap-2 text-sm font-semibold"><MessageSquare className="size-4" /> Chatbot</p>
              <p className="mt-3 ml-auto w-3/4 rounded-xl bg-white/12 px-3 py-2 text-sm">Where is my report?</p>
              <p className="mt-2 w-3/4 rounded-xl bg-white/7 px-3 py-2 text-sm text-slate-300">Here is a help article.</p>
              <p className="mt-2 flex w-16 gap-1 rounded-xl bg-white/7 px-3 py-3">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="size-1.5 animate-pulse rounded-full bg-slate-400" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </p>
            </div>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(split)}
          aria-label="Compare chatbots with operational transformation"
          aria-valuetext={`${Math.round(split)}% chatbot view`}
          onChange={(e) => {
            touched.current = true;
            setSplit(Number(e.target.value));
          }}
          onPointerDown={() => (touched.current = true)}
          className="peer absolute inset-0 z-20 size-full cursor-ew-resize touch-pan-y appearance-none opacity-0 [&::-moz-range-thumb]:h-full [&::-moz-range-thumb]:w-12 [&::-webkit-slider-thumb]:h-[40rem] [&::-webkit-slider-thumb]:w-12 [&::-webkit-slider-thumb]:appearance-none"
        />
        <div aria-hidden className="bg-accent-bright pointer-events-none absolute inset-y-0 z-10 w-1 -translate-x-1/2 shadow-[0_0_24px_#73fdff] peer-focus-visible:[&>span]:ring-4 peer-focus-visible:[&>span]:ring-white" style={{ left: `${split}%` }}>
          <span className="bg-accent-bright text-ink absolute top-1/2 left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-[0_0_30px_#73fdff]">
            <ChevronsLeftRight className="size-6" />
          </span>
        </div>
      </div>
      <p className="text-muted mt-3 text-center text-xs">Illustration: drag the divider to compare. The chat and business areas are examples.</p>
      <p className={cn(gradientText, "mt-8 text-center text-2xl font-extrabold sm:text-3xl")}>From chatbots to an Agentic Enterprise</p>
    </section>
  );
}
