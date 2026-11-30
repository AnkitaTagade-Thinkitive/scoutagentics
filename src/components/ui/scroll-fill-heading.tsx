"use client";

// Words light up one by one as the heading scrolls through the viewport.
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type Part = { text: string; className?: string };

export function ScrollFillHeading({ parts, className }: { parts: Part[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 92%", "end 55%"] });
  const words = parts.flatMap((p) => p.text.split(" ").map((word) => ({ word, className: p.className })));

  return (
    <h2 ref={ref} className={cn("text-3xl sm:text-[2.75rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-balance", className)}>
      {words.map((w, i) => (
        <Word key={`${w.word}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} className={w.className}>
          {w.word}
        </Word>
      ))}
    </h2>
  );
}

function Word({
  children,
  progress,
  range,
  className,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <>
      <motion.span data-reveal style={{ opacity }} className={cn("inline-block motion-reduce:!opacity-100", className)}>
        {children}
      </motion.span>{" "}
    </>
  );
}
