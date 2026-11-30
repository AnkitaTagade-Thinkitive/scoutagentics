"use client";

// Adapted from Aceternity UI "hover-border-gradient". Renders a link, uses the Scout cyan
// button gradient, and stays still when reduced motion is requested.
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const stops = [
  "radial-gradient(20.7% 50% at 50% 0%, #fff 0%, rgba(255,255,255,0) 100%)",
  "radial-gradient(16.6% 43.1% at 0% 50%, #fff 0%, rgba(255,255,255,0) 100%)",
  "radial-gradient(20.7% 50% at 50% 100%, #fff 0%, rgba(255,255,255,0) 100%)",
  "radial-gradient(16.2% 41.2% at 100% 50%, #fff 0%, rgba(255,255,255,0) 100%)",
];
const highlight = "radial-gradient(75% 181% at 50% 50%, #73fdff 0%, rgba(255,255,255,0) 100%)";

export function HoverBorderGradient({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [step, setStep] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (hovered || reduceMotion) return;
    const interval = setInterval(() => setStep((s) => (s + 1) % stops.length), 1000);
    return () => clearInterval(interval);
  }, [hovered, reduceMotion]);

  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative inline-flex w-fit rounded-full bg-white/15 p-[2px] shadow-[0_4px_20px_rgba(14,165,233,0.35)] transition-shadow duration-300 hover:shadow-[0_8px_28px_rgba(14,165,233,0.55)]",
        className,
      )}
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 rounded-[inherit] blur-[2px]"
        initial={{ background: stops[0] }}
        animate={{ background: hovered ? highlight : stops[step] }}
        transition={{ ease: "linear", duration: 1 }}
      />
      <span className="from-sky-cta to-cyan-cta relative z-10 inline-flex items-center gap-2 rounded-[inherit] bg-linear-135 px-7 py-3 text-[15px] font-semibold text-white">
        {children}
      </span>
    </a>
  );
}
