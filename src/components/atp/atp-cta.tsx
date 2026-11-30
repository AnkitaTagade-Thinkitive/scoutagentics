"use client";

// "Ignition" (custom): a countdown runs behind the offer, then the engines light.
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { DEMO_URL } from "@/data/site";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const sparks = Array.from({ length: 46 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 3 + (i % 5) * 2,
  delay: ((i * 13) % 30) / 10,
  duration: 1.8 + (i % 7) * 0.35,
}));

export function AtpCta() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = usePrefersReducedMotion();
  const [count, setCount] = useState(3);
  const lit = reduceMotion || (seen && count === 0);

  useEffect(() => {
    if (!seen || reduceMotion || count === 0) return;
    const timer = setTimeout(() => setCount((c) => c - 1), 850);
    return () => clearTimeout(timer);
  }, [seen, reduceMotion, count]);

  return (
    <section className="px-6 py-10">
      <style>{`@keyframes atp-spark { from { transform: translateY(0) scale(1); opacity: 1 } to { transform: translateY(-420px) scale(0.2); opacity: 0 } }`}</style>
      <div ref={ref} className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-cyan-300/35 bg-[#04131d] px-6 py-12 text-center">
        {/* Engine glow and sparks */}
        <motion.div aria-hidden initial={false} animate={{ opacity: lit ? 1 : 0, scaleY: lit ? 1 : 0.2 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-x-0 bottom-0 h-3/4 origin-bottom bg-[radial-gradient(ellipse_at_50%_100%,rgb(207_250_254/0.65),rgb(14_165_233/0.45)_28%,transparent_68%)]" />
        {lit && !reduceMotion && (
          <div aria-hidden className="absolute inset-0">
            {sparks.map((s, i) => (
              <span key={i} className="bg-accent-bright absolute bottom-0 rounded-full opacity-0 shadow-[0_0_8px_#22d3ee]" style={{ left: `${s.left}%`, width: s.size, height: s.size, animation: `atp-spark ${s.duration}s ${s.delay}s ease-out infinite` }} />
            ))}
          </div>
        )}
        {!reduceMotion && seen && count > 0 && (
          <motion.span key={count} aria-hidden initial={{ scale: 2.2, opacity: 0 }} animate={{ scale: 1, opacity: [0, 0.35, 0.12] }} transition={{ duration: 0.75 }} className="text-accent-bright absolute inset-0 grid place-items-center text-[10rem] leading-none font-extrabold sm:text-[13rem]">
            {count}
          </motion.span>
        )}
        <div className="relative">
          <h2 className="mx-auto max-w-4xl text-3xl sm:text-[2.75rem] leading-[1.1] font-extrabold tracking-tight text-balance">
            Ready to explore your <span className={cn(gradientText, "block pb-1")}>agentic future?</span>
          </h2>
          <p className="text-soft mx-auto mt-3 max-w-2xl text-[15px]">Book a free Agentic Readiness Assessment and get a prioritized, data-driven roadmap to governed AI.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={DEMO_URL} className="from-sky-cta to-cyan-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-6 py-3 text-sm font-semibold shadow-[0_0_50px_rgb(14_165_233/0.75)] transition hover:-translate-y-0.5">
              Book a Free Assessment <ArrowRight aria-hidden className="size-4" />
            </a>
            <a href={DEMO_URL} className="glass bg-ink/70! rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5">Talk to an Expert</a>
          </div>
        </div>
      </div>
    </section>
  );
}
