"use client";

// Word-by-word blur reveal, adapted from Aceternity UI "text-generate-effect".
import { motion } from "motion/react";

export function BlurWords({ parts }: { parts: { text: string; className?: string }[] }) {
  const words = parts.flatMap((p) => p.text.split(" ").map((word) => ({ word, className: p.className })));

  return (
    <motion.span
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.7 }}
      transition={{ staggerChildren: 0.07 }}
    >
      {words.map((w, i) => (
        <span key={`${w.word}-${i}`}>
          <motion.span
            data-reveal
            className={`inline-block ${w.className ?? ""}`}
            variants={{
              hidden: { opacity: 0, y: 28, filter: "blur(14px)" },
              shown: { opacity: 1, y: 0, filter: "blur(0px)" },
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {w.word}
          </motion.span>{" "}
        </span>
      ))}
    </motion.span>
  );
}
