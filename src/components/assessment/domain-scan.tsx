"use client";

// "73-domain scan" (custom): scrolling lights one tile for each capability domain while the
// six-week bar fills. The page does not name the domains, so the tiles are numbered only.
import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { gradientText } from "@/components/home/section-heading";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const DOMAINS = 73;
const WEEKS = 6;
const tints = ["bg-[#73fdff] shadow-[0_0_16px_#73fdff]", "bg-[#22d3ee] shadow-[0_0_16px_#22d3ee]", "bg-[#38bdf8] shadow-[0_0_16px_#38bdf8]", "bg-[#2dd4bf] shadow-[0_0_16px_#2dd4bf]"];

export function DomainScan() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const [scrolled, setScrolled] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 85%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setScrolled(Math.max(0, Math.min(1, v))));

  const progress = reduceMotion ? 1 : scrolled;
  const lit = Math.round(progress * DOMAINS);

  return (
    <section ref={ref} aria-label="73 capability domains over 6 weeks" className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-[2rem] border border-white/12 bg-[#04131d]/85 p-5 shadow-[0_30px_90px_rgb(0_0_0/0.45)] sm:p-10">
        <div className="flex flex-wrap items-end justify-center gap-x-6 gap-y-2 text-center sm:justify-between sm:text-left">
          <p className="flex items-end gap-4">
            <span aria-hidden className={cn(gradientText, "min-w-[2ch] text-8xl leading-[0.85] font-black tabular-nums sm:text-[10rem]")}>{lit}</span>
            <span className="pb-1 text-xl leading-tight font-bold sm:text-3xl">
              <span aria-hidden>of 73</span>
              <span className="sr-only">73</span>
              <span className="block">capability domains</span>
            </span>
          </p>
          <p className="text-muted text-sm">{reduceMotion ? "Every domain is covered." : "Scroll to run the scan."}</p>
        </div>

        <div aria-hidden className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(2.1rem,1fr))] gap-1.5 sm:grid-cols-[repeat(auto-fill,minmax(3.1rem,1fr))] sm:gap-2">
          {Array.from({ length: DOMAINS }, (_, i) => {
            const on = i < lit;
            return (
              <span key={i} className={cn("text-ink grid aspect-square place-items-center rounded-lg text-[10px] font-extrabold tabular-nums transition-[scale,background-color,box-shadow,rotate] duration-300 sm:text-xs", on ? tints[i % tints.length] : "scale-90 -rotate-6 bg-white/[0.06] text-white/25", i === lit - 1 && lit < DOMAINS && "scale-125")}>
                {i + 1}
              </span>
            );
          })}
        </div>

        <div aria-hidden className="mt-8 grid grid-cols-6 gap-2">
          {Array.from({ length: WEEKS }, (_, w) => (
            <div key={w}>
              <span className="block h-3 overflow-hidden rounded-full bg-white/10">
                <span className="from-sky-cta to-accent-bright block h-full origin-left bg-gradient-to-r" style={{ transform: `scaleX(${Math.max(0, Math.min(1, progress * WEEKS - w))})` }} />
              </span>
              <span className={cn("mt-2 block text-center text-[11px] font-bold sm:text-sm", progress * WEEKS > w ? "text-accent-bright" : "text-muted")}>
                <span className="max-sm:hidden">Week </span>
                <span className="sm:hidden">W</span>
                {w + 1}
              </span>
            </div>
          ))}
        </div>
        <p className="text-muted mt-6 text-center text-xs">Illustration of the assessment&apos;s scope over 6 weeks. It does not show the real order or schedule.</p>
      </div>
    </section>
  );
}
