"use client";

/**
 * Sticky stacking cards adapted from Skiper UI "skiper16" (https://skiper-ui.com).
 * Free version: attribution to Skiper UI is required (shown in the site footer).
 * Author: @gurvinder-singh02. Changes: text cards, Scout colours, native scrolling
 * instead of Lenis, and no scaling when reduced motion is requested.
 */
import { EyeOff, MessageSquareWarning, Network, ShieldAlert, Shuffle, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { BlurWords } from "@/components/ui/blur-words";
import { RiskVisual } from "./risk-visual";
import { gradientText } from "./section-heading";

const risks: { text: string; icon: LucideIcon }[] = [
  { text: "Shadow AI and agent sprawl", icon: Network },
  { text: "Inconsistent decision making", icon: Shuffle },
  { text: "Hallucinations and misinformation", icon: MessageSquareWarning },
  { text: "Compliance and security risks", icon: ShieldAlert },
  { text: "Limited visibility into AI behavior", icon: EyeOff },
];

export function AiRisks() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 30%", "end 70%"] });

  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <p className="text-muted mb-4 text-sm font-medium tracking-widest uppercase">The AI challenge</p>
        <h2 className="text-3xl sm:text-[2.75rem] leading-[1.1] font-bold tracking-tight">
          <BlurWords
            parts={[
              { text: "AI Adoption Is Accelerating." },
              { text: "AI Governance Must Keep Pace.", className: gradientText },
            ]}
          />
        </h2>
        <p className="text-body mt-6 leading-relaxed">
          Organizations are rapidly deploying AI across every department — but many lack the visibility, standards, and
          oversight needed to manage AI at scale. Without governance, organizations face:
        </p>
        <p className="text-body mt-6 text-[17px] leading-relaxed">
          Scout helps organizations scale AI responsibly by putting{" "}
          <strong className="text-frost font-semibold">governance at the center of every solution.</strong>
        </p>
      </div>

      <ol ref={listRef} className="pb-10">
        {risks.map((risk, i) => (
          <RiskCard key={risk.text} {...risk} index={i} progress={scrollYProgress} />
        ))}
      </ol>
    </section>
  );
}

function RiskCard({
  text,
  icon: Icon,
  index,
  progress,
}: {
  text: string;
  icon: LucideIcon;
  index: number;
  progress: MotionValue<number>;
}) {
  const reduceMotion = useReducedMotion();
  const targetScale = 1 - (risks.length - index - 1) * 0.055;
  const scale = useTransform(progress, [index / risks.length, 1], [1, targetScale]);

  return (
    <li className="sticky mb-28 last:mb-0" style={{ top: `${112 + index * 20}px` }}>
      <motion.div
        style={{ scale: reduceMotion ? 1 : scale }}
        // Solid, so that cards stacked behind do not show through.
        className="bg-navy-2 relative flex origin-top flex-col overflow-hidden rounded-3xl border border-white/12 p-7 shadow-[0_-10px_30px_rgb(0_0_0/0.35)]"
      >
        <div className="flex items-center justify-between">
          <span className="text-soft grid size-11 place-items-center rounded-xl border border-white/12">
            <Icon aria-hidden className="size-5" strokeWidth={1.7} />
          </span>
          <span aria-hidden className="text-muted text-sm font-semibold tabular-nums">0{index + 1}</span>
        </div>
        <div className="mt-4">
          <RiskVisual kind={index} />
        </div>
        <p className="text-frost mt-5 border-t border-white/10 pt-5 text-xl font-semibold sm:text-2xl">{text}</p>
      </motion.div>
    </li>
  );
}
