"use client";

// "Promise Engine" scanner (custom): the page's Input → Engine → Output diagram, animated.
import { Check, CircleCheck, ShieldCheck, Zap } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gradientText, SectionHeading } from "@/components/home/section-heading";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const promises = ["Drift Detection", "Reliability", "Governance", "Autonomy"];
const proofs = ["Traceable decision lineage", "Explainable AI actions", "Compliant by default"];
// 0 = input fires, 1..4 = the four promises are checked, 5 = verified output.
const OUTPUT = promises.length + 1;

function Stage({ title, sub, lit, big, children }: { title: string; sub: string; lit: boolean; big?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className={cn("relative grid place-items-center overflow-hidden rounded-[2rem] border-2 transition-all duration-500", big ? "size-40 sm:size-48" : "size-28 sm:size-32", lit ? "border-accent-bright bg-brand shadow-[0_0_60px_#22d3ee]" : "bg-navy-2 border-white/15")}>
        {children}
      </div>
      <p className={cn("mt-4 text-xl font-extrabold", big && "text-accent-bright text-2xl")}>{title}</p>
      <p className="text-muted text-sm">{sub}</p>
    </div>
  );
}

export function Engine() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduceMotion = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);
  const step = reduceMotion ? OUTPUT : tick;
  const scanning = step > 0 && step < OUTPUT;

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const timer = setTimeout(() => setTick((t) => (t + 1) % (OUTPUT + 1)), tick === OUTPUT ? 2600 : 1100);
    return () => clearTimeout(timer);
  }, [tick, inView, reduceMotion]);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading eyebrow="Platform Architecture" title="How Scout Uses" accent="Promise Theory" />
      <p className="text-body mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed">
        We built the <strong className="text-accent-bright">AI² Integrity Layer</strong> directly on Promise Theory
        principles. Scout validates every AI action before it executes, ensuring compliance and safety.
      </p>

      <div ref={ref} className="beam-border bg-ink/93 relative mt-14 overflow-hidden rounded-[2.5rem] border border-white/12 p-6 shadow-[0_50px_120px_rgb(0_0_0/0.65),0_0_90px_rgb(34_211_238/0.2)] sm:p-10">
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgb(115_253_255/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(115_253_255/0.07)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
        <span className="bg-accent/15 text-accent-bright absolute top-5 right-5 grid size-14 place-items-center rounded-full font-black">AI²</span>

        <div aria-hidden className="relative grid items-center gap-6 pt-10 lg:grid-cols-[auto_1fr_auto_1fr_auto]">
          <Stage title="Input" sub="Trigger Event" lit={step === 0}>
            <Zap className={cn("size-12", step === 0 ? "text-white" : "text-accent")} />
          </Stage>
          <Wire on={step >= 1} />
          <Stage big title="Promise Engine" sub="Validation Layer" lit={scanning}>
            <ShieldCheck className="text-accent-bright size-20" strokeWidth={1.4} />
            {/* Laser sweeping the action while it is validated. */}
            {scanning && (
              <motion.span className="bg-accent-bright absolute inset-x-0 h-1 shadow-[0_0_22px_7px_#22d3ee]" initial={{ top: "6%" }} animate={{ top: ["6%", "92%", "6%"] }} transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }} />
            )}
          </Stage>
          <Wire on={step === OUTPUT} />
          <Stage title="Output" sub="Verified Action" lit={step === OUTPUT}>
            <CircleCheck className={cn("size-14 transition-transform duration-500", step === OUTPUT ? "scale-125 text-white" : "text-accent/50")} />
          </Stage>
        </div>

        <ul className="relative mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {promises.map((p, i) => {
            const passed = step > i;
            return (
              <li key={p} className={cn("flex flex-col items-center rounded-2xl border px-3 py-4 text-center transition-all duration-500", step === i + 1 ? "border-accent-bright bg-brand/60 -translate-y-2 shadow-[0_0_36px_#22d3ee]" : passed ? "border-accent/60 bg-brand/25" : "border-white/12 bg-white/4")}>
                <span aria-hidden className={cn("grid size-8 place-items-center rounded-full transition-colors", passed ? "bg-accent-bright text-ink" : "bg-white/10")}>
                  {passed && <Check className="size-5" strokeWidth={4} />}
                </span>
                <span className="text-accent mt-2 text-[10px] font-black tracking-[0.3em]">PROMISE</span>
                <span className="mt-1 font-extrabold">{p}</span>
              </li>
            );
          })}
        </ul>
        {/* Values shown in the live site's diagram. */}
        <dl className="relative mt-8 flex flex-wrap justify-center gap-x-10 gap-y-2 border-t border-white/10 pt-5 font-mono text-sm">
          {[["LATENCY", "<10MS"], ["CONFIDENCE", "99.9%"], ["TRACE ID", "#8492A"]].map(([k, v]) => (
            <div key={k} className="flex gap-2">
              <dt className="text-muted">{k}:</dt>
              <dd className="text-accent-bright font-bold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-12 grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h3 className={`${gradientText} text-2xl font-black tracking-tight sm:text-2xl`}>The Promise Engine</h3>
          <p className="text-soft mt-4 text-lg leading-relaxed">
            Each agent evaluates variance, reliability, and trust signals before acting. It&apos;s not just about doing the
            task—it&apos;s about keeping the promise of safety and accuracy.
          </p>
        </div>
        <ul className="space-y-3">
          {proofs.map((p) => (
            <li key={p} className="bg-navy-2/80 border-accent/35 flex items-center gap-4 rounded-2xl border p-4 text-lg font-bold">
              <span className="bg-accent text-ink grid size-9 place-items-center rounded-full shadow-[0_0_20px_#22d3ee]"><Check aria-hidden className="size-5" strokeWidth={3.5} /></span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Wire({ on }: { on: boolean }) {
  return (
    <div className="relative mx-auto h-1.5 w-full max-w-28 overflow-hidden rounded-full bg-white/10 max-lg:h-10 max-lg:w-1.5 lg:-mt-14 lg:max-w-none">
      <span className={cn("from-brand to-accent-bright absolute inset-0 bg-linear-to-r shadow-[0_0_16px_#22d3ee] transition-transform duration-700 max-lg:bg-linear-to-b", on ? "translate-0" : "max-lg:-translate-y-full lg:-translate-x-full")} />
    </div>
  );
}
