"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { ParticleField } from "@/components/ui/particle-field";
import { DEMO_URL } from "@/data/site";

export function StudioCta() {
  const [boost, setBoost] = useState(false);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="beam-border bg-ink relative overflow-hidden rounded-[2rem] border border-white/10 px-6 py-10 text-center shadow-[0_0_90px_rgb(34_211_238/0.25)]">
        <ParticleField variant="warp" boost={boost} />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_50%_55%_at_center,rgb(6_20_30/0.85),transparent)]" />
        <div className="relative">
          <SectionHeading compact title="Build your first agent" accent="today." description="Go from idea to a governed, production-ready agent — fast." />
          {/* Pointing at or focusing the buttons jumps the star field to warp speed. */}
          <div
            onPointerEnter={() => setBoost(true)}
            onPointerLeave={() => setBoost(false)}
            onFocus={() => setBoost(true)}
            onBlur={() => setBoost(false)}
            className="mx-auto mt-3 flex w-fit flex-wrap items-center justify-center gap-4 p-3"
          >
            <HoverBorderGradient href={DEMO_URL}>
              See Agent Studio in Action <ArrowRight aria-hidden className="size-4" />
            </HoverBorderGradient>
            <a href={DEMO_URL} className="rounded-full border-[1.5px] border-slate-400/40 px-6 py-2.5 text-sm font-semibold backdrop-blur transition hover:border-white/70 hover:bg-white/8">
              Talk to an Expert
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
