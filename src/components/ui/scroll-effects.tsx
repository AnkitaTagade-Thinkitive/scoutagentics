"use client";

// Page-wide extra: a scroll progress bar.
import { motion, useScroll, useSpring } from "motion/react";

export function ScrollEffects() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: progress }}
      className="from-brand via-accent to-accent-bright fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-linear-to-r shadow-[0_0_14px_#22d3ee]"
    />
  );
}
