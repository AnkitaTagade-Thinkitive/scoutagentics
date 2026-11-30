"use client";

import { ArrowRight, Check } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { gradientText } from "@/components/home/section-heading";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { ParticleField } from "@/components/ui/particle-field";
import { DEMO_URL } from "@/data/site";

// `from` is where each card starts: negative comes in from the left, positive from the right.
const chips = [
  { label: "Built by anyone", position: "left-0 top-[18%] lg:-left-16", float: "0s", from: "-60vw", enter: 0.1 },
  { label: "Governed by default", position: "right-0 top-[6%] lg:-right-20", float: "-2s", from: "60vw", enter: 0.4 },
  { label: "Production-ready", position: "right-0 bottom-[26%] lg:-right-14", float: "-4s", from: "60vw", enter: 0.7 },
];

export function StudioHero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20">
      <ParticleField variant="vortex" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_48%_34%_at_50%_28%,rgb(7_24_35/0.9),transparent)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <h1 className="glass beam-border text-accent-bright inline-block rounded-full px-5 py-2 text-sm font-semibold sm:text-base">
          Agent Studio, Management, and Governance
        </h1>
        <h2 className="mt-8 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.02] font-extrabold tracking-[-0.035em]">
          From idea to governed agent -
          <br />
          <span className={`${gradientText} drop-shadow-[0_0_36px_rgb(34_211_238/0.55)]`}>in days, not quarters.</span>
        </h2>
        <p className="text-soft mx-auto mt-7 max-w-2xl text-lg leading-relaxed">
          Give every team the power to build agents — <strong className="text-frost">safely</strong>. Agent Studio is a{" "}
          <strong className="text-frost">low-code</strong> studio where <strong className="text-frost">anyone</strong> can
          design, deploy, and govern production-ready agents in minutes — no engineering required, and no cutting corners
          on control.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <HoverBorderGradient href={DEMO_URL}>
            Schedule a Demo <ArrowRight aria-hidden className="size-4" />
          </HoverBorderGradient>
          <a href="#lifecycle" className="rounded-full border-[1.5px] border-slate-400/40 px-7 py-3 text-[15px] font-semibold text-slate-200 backdrop-blur transition hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/8">
            Explore the Platform
          </a>
        </div>
      </div>

      <Laptop />
    </section>
  );
}

/** Lid-opening laptop, inspired by Aceternity UI "macbook-scroll". */
function Laptop() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 52%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const lid = useTransform(progress, [0.15, 1], [-68, 0]);
  const scale = useTransform(progress, [0.15, 1], [0.86, 1]);
  const glow = useTransform(progress, [0.3, 1], [0.15, 1]);

  return (
    // The container triggers the card entrance: the cards start off screen, so they
    // could never detect their own arrival in the viewport.
    <motion.div ref={ref} initial="aside" whileInView="placed" viewport={{ once: true, amount: 0.55 }} className="relative z-10 mx-auto mt-20 max-w-[860px] px-4">
      <motion.div aria-hidden style={{ opacity: glow }} className="absolute -inset-x-10 -inset-y-16 rounded-full bg-[radial-gradient(ellipse,rgb(34_211_238/0.42),transparent_66%)]" />
      <motion.div style={{ scale }} className="relative [perspective:1600px] motion-reduce:!transform-none">
        <motion.div style={{ rotateX: lid }} className="mx-auto w-[92%] origin-bottom motion-reduce:!transform-none">
          <div className="beam-border bg-ink relative rounded-t-3xl rounded-b-lg border border-white/20 p-2.5 shadow-[0_0_70px_rgb(34_211_238/0.35)] sm:p-4">
            <div className="grid place-items-center rounded-xl bg-[#e4f1f4] py-3 sm:py-4">
              <Image
                src="/images/agent-studio/builder.webp"
                alt="Agent Studio builder screen for configuring a new AI agent"
                width={579}
                height={495}
                loading="eager"
                sizes="(min-width: 640px) 579px, 90vw"
                className="h-auto w-[92%] max-w-[579px] rounded-lg"
              />
            </div>
          </div>
        </motion.div>
        {/* Base */}
        <div aria-hidden className="relative h-5 rounded-b-3xl bg-linear-to-b from-slate-400 via-slate-600 to-slate-800 shadow-[0_30px_50px_rgb(0_0_0/0.6)]">
          <span className="absolute top-0 left-1/2 h-2 w-28 -translate-x-1/2 rounded-b-xl bg-slate-800" />
        </div>
      </motion.div>
      {chips.map((c) => (
        <motion.p
          key={c.label}
          data-reveal
          variants={{
            aside: { x: c.from, opacity: 0 },
            placed: { x: 0, opacity: 1, transition: { delay: c.enter, type: "spring", stiffness: 60, damping: 14 } },
          }}
          className={`animate-float bg-navy/90 border-accent/50 absolute hidden items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-[0_16px_40px_rgb(0_0_0/0.55),0_0_28px_rgb(34_211_238/0.35)] backdrop-blur md:flex ${c.position}`}
          style={{ animationDelay: c.float }}
        >
          <span className="bg-accent text-ink grid size-6 place-items-center rounded-full">
            <Check aria-hidden className="size-4" strokeWidth={3} />
          </span>
          {c.label}
        </motion.p>
      ))}
      <ul className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 md:hidden">
        {chips.map((c) => (
          <li key={c.label} className="text-soft flex items-center gap-2 text-sm">
            <Check aria-hidden className="text-accent size-4" /> {c.label}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
