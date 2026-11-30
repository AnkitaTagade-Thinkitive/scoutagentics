"use client";

import { ArrowDown } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { gradientText } from "@/components/home/section-heading";
import { cn } from "@/lib/utils";
import { ParticleWords } from "./particle-words";

const badges = [
  { file: "badge-soc2", alt: "SOC 2 Type II Certified", width: 480, height: 360 },
  { file: "badge-hipaa", alt: "HIPAA Compliant", width: 311, height: 162 },
  { file: "badge-iso", alt: "ISO 42001", width: 225, height: 225 },
  { file: "badge-aws-advanced", alt: "AWS Partner Advanced Tier Services", width: 320, height: 320 },
  { file: "badge-aws-genai", alt: "AWS Partner Generative AI Competency", width: 150, height: 150 },
];

export function AssessmentHero() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-12 text-center lg:pt-36">
      <div className="animate-rise relative mx-auto max-w-5xl">
        <h1 className="text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.06] font-extrabold tracking-tight text-balance">
          Agentic Transformation <span className={cn(gradientText, "pb-1")}>Assessment</span>
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-xl font-semibold text-balance sm:text-2xl">Transform your enterprise into an Agentic Operating Model on AWS</p>
        <p className="text-body mx-auto mt-4 max-w-2xl leading-relaxed sm:text-lg">
          Get a full enterprise assessment of how your business can evolve into an agentic future in 6 weeks —{" "}
          <strong className="font-bold text-amber-300">Fully Funded by AWS!</strong>
        </p>
        <a href="#assessment-form" className="from-sky-cta to-cyan-cta mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-8 py-4 font-semibold shadow-[0_0_40px_rgb(14_165_233/0.6)] transition hover:-translate-y-0.5">
          Get Started Today <ArrowDown aria-hidden className="size-4" />
        </a>
      </div>
      <div className="relative mt-6">
        <ParticleWords />
      </div>

      <ul className="relative mx-auto mt-14 flex max-w-6xl flex-wrap items-stretch justify-center gap-4 [perspective:1200px]">
        {badges.map((b, i) => (
          <motion.li
            key={b.file}
            data-reveal
            initial={{ opacity: 0, rotateY: -100, y: 30 }}
            whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: i * 0.13, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
            className="grid h-28 w-40 place-items-center rounded-2xl bg-white p-2 shadow-[0_18px_40px_rgb(0_0_0/0.45),0_0_30px_rgb(34_211_238/0.2)]"
          >
            <Image src={`/images/assessment/${b.file}.webp`} alt={b.alt} width={b.width} height={b.height} className="max-h-24 w-auto max-w-full object-contain" />
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
