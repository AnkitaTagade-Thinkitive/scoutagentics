"use client";

// Endlessly moving quote wall (inspired by Aceternity UI "infinite-moving-cards"). It pauses
// on hover, focus or the button, and becomes a still grid with reduced motion.
import { Pause, Play, Quote, Star } from "lucide-react";
import { useAnimationFrame, useInView, useMotionValue, useTransform, motion } from "motion/react";
import { useRef, useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const quotes = [
  { quote: "RI² gave us a single source of truth for reliability. We went from reactive firefighting to proactive prevention.", name: "James C.", role: "VP of Engineering, Enterprise Technology Provider" },
  { quote: "Cut our MTTR by 72% in the first month. The ROI was immediate and undeniable.", name: "Sarah J.", role: "Head of DevOps, Global Retail Brand" },
  { quote: "Finally, a metric our executives understand. RI² bridges the gap between engineering and business.", name: "Maria S.", role: "CTO, Leading Financial Services Organization" },
];

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduceMotion = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const offset = useMotionValue(0);
  const x = useTransform(offset, (v) => `${-v}%`);

  // The track holds two identical halves, so wrapping at 50% is seamless.
  useAnimationFrame((_, delta) => {
    if (!inView || paused || hovering || reduceMotion) return;
    offset.set((offset.get() + Math.min(delta, 100) * 0.0014) % 50);
  });

  // Each half repeats the three quotes so it is wider than any screen.
  const half = reduceMotion ? quotes : [...quotes, ...quotes];

  return (
    <section className="overflow-hidden py-24">
      <div className="px-6">
        <SectionHeading title="Loved by IT" accent="teams worldwide" />
        <p className="mt-6 flex items-center justify-center gap-3 font-semibold">
          <span aria-hidden className="flex gap-1">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-5 fill-amber-400 text-amber-400" />)}</span>
          4.9/5 from 500+ reviews
        </p>
      </div>
      <div ref={ref} className="mt-14 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]" onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)} onPointerLeave={() => setHovering(false)}>
        <motion.div style={reduceMotion ? undefined : { x }} className={cn("flex", reduceMotion ? "mx-auto max-w-7xl flex-wrap justify-center" : "w-max")}>
          {(reduceMotion ? [0] : [0, 1]).map((copy) => (
            <ul key={copy} className={cn("flex", reduceMotion && "flex-wrap justify-center")}>
              {half.map((q, i) => {
                // Only the first appearance of each quote is read by screen readers.
                const repeat = copy > 0 || i >= quotes.length;
                return (
                  <li key={`${q.name}-${i}`} aria-hidden={repeat || undefined} className="w-[min(27rem,85vw)] shrink-0 px-3 py-4">
                    <figure className="beam-border bg-ink/92 relative flex h-full flex-col rounded-3xl border border-white/12 p-8 shadow-[0_24px_60px_rgb(0_0_0/0.45),0_0_34px_rgb(34_211_238/0.16)]">
                      <Quote aria-hidden className="text-accent/40 size-10" />
                      <blockquote className="mt-4 text-lg leading-relaxed font-medium">&quot;{q.quote}&quot;</blockquote>
                      <figcaption className="mt-auto flex items-center gap-3.5 pt-7">
                        <span aria-hidden className="from-accent-bright to-brand text-ink grid size-12 shrink-0 place-items-center rounded-full bg-linear-135 text-lg font-black">{q.name[0]}</span>
                        <span>
                          <span className="block font-bold">{q.name}</span>
                          <span className="text-muted block text-sm">{q.role}</span>
                        </span>
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
          ))}
        </motion.div>
      </div>
      {!reduceMotion && (
        <button type="button" onClick={() => setPaused((v) => !v)} className="text-muted mx-auto mt-6 flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs hover:text-white">
          {paused ? <Play aria-hidden className="size-3" /> : <Pause aria-hidden className="size-3" />}
          {paused ? "Resume quotes" : "Pause quotes"}
        </button>
      )}
    </section>
  );
}
