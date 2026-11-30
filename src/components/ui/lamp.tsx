"use client";

// Adapted from Aceternity UI "lamp": two light cones that sweep open over the content.
import { motion } from "motion/react";

const open = {
  viewport: { once: true, amount: 0.6 },
  transition: { delay: 0.2, duration: 1.1, ease: "easeInOut" as const },
};

export function Lamp({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-ink relative isolate overflow-hidden rounded-[2rem] border border-white/10">
      <div aria-hidden="true" className="relative h-72 w-full">
        {/* Light cones */}
        <motion.div
          initial={{ opacity: 0.2, width: "6rem" }}
          whileInView={{ opacity: 1, width: "34rem" }}
          {...open}
          className="absolute top-24 right-1/2 h-48 max-w-[50%] bg-[conic-gradient(from_70deg_at_center_top,#22d3ee,transparent_30%,transparent)] [mask-image:linear-gradient(to_bottom,black,transparent),linear-gradient(to_left,black_55%,transparent)] [mask-composite:intersect]"
        />
        <motion.div
          initial={{ opacity: 0.2, width: "6rem" }}
          whileInView={{ opacity: 1, width: "34rem" }}
          {...open}
          className="absolute top-24 left-1/2 h-48 max-w-[50%] bg-[conic-gradient(from_290deg_at_center_top,transparent,transparent_70%,#22d3ee)] [mask-image:linear-gradient(to_bottom,black,transparent),linear-gradient(to_right,black_55%,transparent)] [mask-composite:intersect]"
        />
        {/* Bloom and filament */}
        <div className="absolute top-12 left-1/2 h-28 w-[26rem] max-w-full -translate-x-1/2 rounded-full bg-cyan-400/35 blur-3xl" />
        <motion.div
          initial={{ width: "3rem", x: "-50%" }}
          whileInView={{ width: "17rem", x: "-50%" }}
          {...open}
          className="bg-accent-bright/60 absolute top-16 left-1/2 h-16 rounded-full blur-2xl"
        />
        <motion.div
          initial={{ width: "4rem", x: "-50%" }}
          whileInView={{ width: "min(34rem, 100%)", x: "-50%" }}
          {...open}
          className="bg-accent-bright absolute top-24 left-1/2 h-0.5 shadow-[0_0_24px_4px_#22d3ee]"
        />
      </div>
      <motion.div
        data-reveal
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        {...open}
        className="relative z-10 -mt-32 px-5 pb-20 text-center sm:px-10"
      >
        {children}
      </motion.div>
    </div>
  );
}
