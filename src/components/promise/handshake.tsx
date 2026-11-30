"use client";

// The page's "Agent A → Agent B" diagram as a live exchange (custom).
import { Check, ShieldCheck } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

// 0 = A makes the promise, 1 = it travels, 2 = B has verified it.
const DURATIONS = [1100, 1700, 2600];

function Agent({ name, lit, verified }: { name: string; lit: boolean; verified?: boolean }) {
  return (
    <div className="relative">
      {lit && <span className="border-accent-bright absolute inset-0 animate-ping rounded-full border-2 [animation-duration:1.6s] motion-reduce:hidden" />}
      <span className={cn("relative grid size-24 place-items-center rounded-full border-4 text-center text-sm font-black tracking-wide transition-all duration-500 sm:size-32 sm:text-lg", lit ? "border-accent-bright bg-brand/60 shadow-[0_0_50px_#22d3ee]" : "border-brand bg-navy-2")}>
        {name}
      </span>
      <span className={cn("bg-accent-bright text-ink absolute -top-1 -right-1 grid size-9 place-items-center rounded-full shadow-[0_0_20px_#22d3ee] transition-all duration-500", verified ? "scale-100 opacity-100" : "scale-0 opacity-0")}>
        <Check className="size-5" strokeWidth={4} />
      </span>
    </div>
  );
}

export function Handshake() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduceMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState(0);
  const step = reduceMotion ? 2 : phase;

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const timer = setTimeout(() => setPhase((p) => (p + 1) % 3), DURATIONS[phase]);
    return () => clearTimeout(timer);
  }, [phase, inView, reduceMotion]);

  return (
    <div ref={ref} role="img" aria-label="Agent A makes a promise to Agent B: explicit verified commitments" className="beam-border bg-ink/92 relative flex min-h-[30rem] flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-white/12 p-6 shadow-[0_34px_80px_rgb(0_0_0/0.55),0_0_60px_rgb(34_211_238/0.18)]">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(rgb(115_253_255/0.2)_1px,transparent_1.5px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div aria-hidden className="relative flex w-full items-center">
        <Agent name="AGENT A" lit={step === 0} verified={step === 2} />
        <div className="relative mx-2 h-20 flex-1">
          <span className="absolute inset-x-0 top-1/2 border-t-4 border-dotted border-white/25" />
          <span className="from-brand to-accent-bright absolute top-1/2 left-0 h-1 -translate-y-1/2 bg-linear-to-r shadow-[0_0_16px_#22d3ee] transition-all ease-in-out" style={{ width: step === 0 ? "0%" : "100%", transitionDuration: step === 1 ? "1500ms" : "300ms" }} />
          <span className="text-accent-bright absolute inset-x-0 -top-1 text-center text-xs font-black tracking-[0.3em]">PROMISE</span>
          <motion.span className="bg-accent-bright text-ink absolute top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl shadow-[0_0_30px_8px_#22d3ee]" initial={false} animate={{ left: step === 0 ? "0%" : "100%", opacity: step === 1 ? 1 : 0, rotate: step === 0 ? 0 : 360 }} transition={{ duration: step === 1 ? 1.5 : 0.2, ease: "easeInOut" }}>
            <ShieldCheck className="size-5" />
          </motion.span>
        </div>
        <Agent name="AGENT B" lit={step === 2} verified={step === 2} />
      </div>
      <p aria-hidden className={cn("relative mt-12 rounded-full border px-5 py-2.5 text-center font-bold transition-all duration-500", step === 2 ? "border-accent-bright bg-accent/15 text-accent-bright shadow-[0_0_34px_rgb(34_211_238/0.5)]" : "text-muted border-white/15")}>
        Explicit Verified Commitments
      </p>
    </div>
  );
}
