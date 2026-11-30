import { ArrowRight, BadgeCheck, Scale, ShieldCheck, Sparkles } from "lucide-react";
import { OverviewVideo } from "@/components/eis/overview-video";
import { gradientText } from "@/components/home/section-heading";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { DEMO_URL } from "@/data/site";
import { DemoForm } from "./demo-form";
import { Helix } from "./helix";

const seals = [
  { label: "Enterprise Grade", icon: ShieldCheck },
  { label: "ISO-Aligned Model", icon: BadgeCheck },
  { label: "AI² Governance", icon: Scale },
];

export function PromiseHero() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden pt-32 pb-20">
      <Helix />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_48%_52%_at_26%_48%,rgb(7_24_35/0.9),transparent)]" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="beam-border bg-accent/12 text-accent-bright relative inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-2 text-sm font-bold">
            <Sparkles aria-hidden className="size-4 motion-safe:animate-pulse" /> New Promise Theory Engine
          </p>
          <h1 className="animate-rise mt-7 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.05] font-black tracking-[-0.035em]">
            Exploring Promise Theory?
          </h1>
          <h2 className={`${gradientText} animate-rise mt-2 pb-2 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.05] font-black tracking-[-0.035em] drop-shadow-[0_0_36px_rgb(34_211_238/0.5)] [animation-delay:0.25s] `}>
            See How Scout Brings It to Life.
          </h2>
          <p className="text-soft mt-6 max-w-xl text-lg leading-relaxed">
            Exploring how to make AI decisions trustworthy? Scout is the only agentic AI platform using Promise Theory for
            reliability, governance, and autonomous decision integrity.{" "}
            <strong className="bg-accent/20 text-frost box-decoration-clone rounded px-1.5">Eliminate black-box anxiety.</strong>
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <HoverBorderGradient href={DEMO_URL}>
              Book a Demo <ArrowRight aria-hidden className="size-4" />
            </HoverBorderGradient>
            <OverviewVideo label="See It in Action" />
          </div>
          <ul className="mt-10 flex flex-wrap gap-3">
            {seals.map((s, i) => (
              <li key={s.label} className="animate-float bg-navy/90 border-accent/40 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-bold shadow-[0_14px_34px_rgb(0_0_0/0.5),0_0_24px_rgb(34_211_238/0.25)]" style={{ animationDelay: `${-i * 2}s` }}>
                <s.icon aria-hidden className="text-accent-bright size-5" /> {s.label}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-md">
          <DemoForm />
        </div>
      </div>
    </section>
  );
}
