"use client";

// Giant gauges that fill as the numbers count up.
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { gradientText, SectionHeading } from "@/components/home/section-heading";
import { CountUp } from "@/components/ui/count-up";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { DEMO_URL } from "@/data/site";

const outcomes = [
  { value: 85, suffix: "%", decimals: 0, fill: 0.85, title: "Reduction in Alert Noise", text: "Filter out redundant and cascading alerts automatically" },
  { value: 10, suffix: "x", decimals: 0, fill: 1, title: "Faster Root Cause Detection", text: "AI-powered correlation identifies issues in seconds" },
  { value: 70, suffix: "%", decimals: 0, fill: 0.7, title: "Faster Incident Resolution", text: "Reduce MTTR with intelligent prioritization and routing" },
  { value: 99.9, suffix: "%", decimals: 1, fill: 0.999, title: "Service Reliability", text: "Predictive intelligence prevents incidents before impact" },
];

export function Outcomes() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading title="Business" accent="Outcomes" description="Measurable impact on your operations" />
      <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {outcomes.map((o, i) => (
          <li key={o.title} className="flex flex-col items-center text-center">
            <div className="relative aspect-square w-full max-w-64">
              <div aria-hidden className="absolute inset-4 rounded-full bg-cyan-400/20 blur-2xl" />
              <span aria-hidden className="animate-orbit-fast border-accent/35 absolute -inset-2 rounded-full border-2 border-dashed [animation-duration:30s]" />
              <svg aria-hidden viewBox="0 0 100 100" className="relative size-full -rotate-90">
                <defs>
                  <linearGradient id={`gauge-${i}`} x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#73fdff" />
                    <stop offset="1" stopColor="#0ea5e9" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="43" fill="#06141e" stroke="#fff" strokeOpacity="0.09" strokeWidth="7" />
                <motion.circle
                  cx="50" cy="50" r="43" fill="none" stroke={`url(#gauge-${i})`} strokeWidth="7" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: o.fill }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 2.2, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="drop-shadow-[0_0_5px_#22d3ee]"
                />
              </svg>
              <p className={`${gradientText} absolute inset-0 grid place-items-center text-5xl font-extrabold tracking-tighter drop-shadow-[0_0_24px_rgb(34_211_238/0.5)]`}>
                <span><CountUp value={o.value} suffix={o.suffix} decimals={o.decimals} /></span>
              </p>
            </div>
            <h3 className="mt-7 text-lg font-bold">{o.title}</h3>
            <p className="text-body mt-2 max-w-60 text-[15px]">{o.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-14 flex justify-center">
        <HoverBorderGradient href={DEMO_URL}>
          Schedule a Demo <ArrowRight aria-hidden className="size-4" />
        </HoverBorderGradient>
      </div>
    </section>
  );
}
