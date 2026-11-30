"use client";

// Adapted from Aceternity UI "container-scroll-animation": a frame that swings from a
// 3D tilt to flat as it scrolls into view. Natural height instead of a fixed 80rem.
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

export function ContainerScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 12%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26 });
  const rotateX = useTransform(progress, [0, 1], [38, 0]);
  const scale = useTransform(progress, [0, 1], [0.82, 1]);

  return (
    <div ref={ref} className="[perspective:1300px]">
      {/* CSS handles reduced motion, so server and browser markup stay identical. */}
      <motion.div style={{ rotateX, scale }} className="origin-top motion-reduce:!transform-none">
        {children}
      </motion.div>
    </div>
  );
}
