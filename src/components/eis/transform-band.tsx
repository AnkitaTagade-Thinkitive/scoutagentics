"use client";

// Mid-page call to action with two giant lines that slide past each other on scroll.
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Aurora } from "@/components/ui/aurora";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { DEMO_URL } from "@/data/site";

const line = "pointer-events-none flex w-max gap-10 text-6xl leading-none font-black tracking-tighter whitespace-nowrap uppercase select-none sm:text-8xl";

export function TransformBand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const toLeft = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const toRight = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);

  return (
    <section ref={ref} className="bg-ink/85 relative my-10 overflow-hidden border-y border-white/12 py-12">
      <Aurora />
      <motion.div aria-hidden style={{ x: toLeft }} className={`${line} text-transparent [-webkit-text-stroke:1.5px_rgb(115_253_255/0.45)] motion-reduce:!transform-none`}>
        {Array.from({ length: 4 }, (_, i) => <span key={i}>Signal over noise</span>)}
      </motion.div>
      <div className="relative mx-auto max-w-4xl px-6 py-14 text-center">
        <h2 className="text-2xl sm:text-3xl leading-tight font-extrabold tracking-tight text-balance">
          Ready to transform your infrastructure monitoring with AI-powered insights?
        </h2>
        <HoverBorderGradient href={DEMO_URL} className="mt-9">
          Get started now <ArrowRight aria-hidden className="size-4" />
        </HoverBorderGradient>
      </div>
      <motion.div aria-hidden style={{ x: toRight }} className={`${line} from-brand via-accent to-brand bg-linear-to-r bg-clip-text text-transparent opacity-40 motion-reduce:!transform-none`}>
        {Array.from({ length: 4 }, (_, i) => <span key={i}>Actionable intelligence</span>)}
      </motion.div>
    </section>
  );
}
