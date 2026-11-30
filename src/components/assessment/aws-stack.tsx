"use client";

// "Falling blocks" (custom): the AWS foundation drops into place, block on block, and the
// Agentic Enterprise lands on top.
import { Boxes, Cloud, Crown, Database, Zap, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { gradientText, SectionHeading } from "@/components/home/section-heading";
import { cn } from "@/lib/utils";

/** Listed from the bottom of the stack upwards. */
const blocks: { name: string; icon: LucideIcon; width: string; front: string; top: string; side: string }[] = [
  { name: "Modern cloud architectures", icon: Cloud, width: "w-full", front: "from-[#0c6983] to-[#094c61]", top: "bg-[#1590b0]", side: "bg-[#06313f]" },
  { name: "S3", icon: Database, width: "w-[86%]", front: "from-[#0e7490] to-[#0c5a73]", top: "bg-[#22a9cc]", side: "bg-[#083a4a]" },
  { name: "Lambda", icon: Zap, width: "w-[72%]", front: "from-[#0284c7] to-[#075985]", top: "bg-[#38bdf8]", side: "bg-[#0a3d5c]" },
  { name: "AWS Bedrock", icon: Boxes, width: "w-[58%]", front: "from-[#0891b2] to-[#0e7490]", top: "bg-[#67e8f9]", side: "bg-[#0b4f61]" },
  { name: "Agentic Enterprise", icon: Crown, width: "w-[48%]", front: "from-[#f59e0b] to-[#b45309]", top: "bg-[#fcd34d]", side: "bg-[#7c3a06]" },
];

export function AwsStack() {
  return (
    <section className="mx-auto max-w-5xl overflow-hidden px-6 py-20">
      <SectionHeading eyebrow="Your foundation" title="Built natively on" accent="AWS" />
      <motion.ul initial="up" whileInView="down" viewport={{ once: true, amount: 0.45 }} transition={{ staggerChildren: 0.38 }} className="mx-auto mt-16 flex max-w-3xl flex-col-reverse items-center gap-1 pr-6">
        {blocks.map((b, i) => {
          const crown = i === blocks.length - 1;
          return (
            <motion.li
              key={b.name}
              data-reveal
              variants={{ up: { y: -520, opacity: 0 }, down: { y: 0, opacity: 1 } }}
              transition={{ type: "spring", stiffness: 150, damping: 13 }}
              className={cn("relative", b.width, crown && "mb-3")}
            >
              {/* Top and side faces give each block its depth. */}
              <span aria-hidden className={cn("absolute bottom-full left-0 h-4 w-full origin-bottom skew-x-[-45deg]", b.top)} />
              <span aria-hidden className={cn("absolute top-0 left-full h-full w-4 origin-left skew-y-[-45deg]", b.side)} />
              <div className={cn("relative flex min-h-18 items-center justify-center gap-3 bg-gradient-to-b px-2 py-3 text-center sm:min-h-22", b.front, crown && "shadow-[0_0_60px_rgb(245_158_11/0.65)]")}>
                <b.icon aria-hidden className="size-6 shrink-0 sm:size-8" />
                <span className="text-sm leading-tight font-extrabold sm:text-2xl">{b.name}</span>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
      <div aria-hidden className="mx-auto mt-2 h-8 max-w-3xl rounded-[100%] bg-cyan-400/40 blur-xl" />
      <p className={cn(gradientText, "mt-4 text-center text-lg font-bold")}>A step-by-step roadmap to an Agentic Enterprise</p>
      <p className="text-muted mt-3 text-center text-xs">The stacking order is decorative. This is not an architecture diagram.</p>
    </section>
  );
}
