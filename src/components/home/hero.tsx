import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { Aurora } from "@/components/ui/aurora";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { ParticleNetwork } from "@/components/ui/particle-network";
import { Spotlight } from "@/components/ui/spotlight";
import { Tilt } from "@/components/ui/tilt";
import { DEMO_URL } from "@/data/site";
import { gradientText } from "./section-heading";

const assurances = ["Explainable AI", "Enterprise-grade security", "Full auditability"];

// CSS entrance (not JavaScript) so the headline animates as soon as the page paints.
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="animate-rise block origin-bottom pb-1" style={{ animationDelay: `${delay}s` }}>
      {children}
    </span>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-dvh items-center overflow-hidden pt-32 pb-24">
      <Aurora />
      {/* Perspective floor grid */}
      <div aria-hidden className="absolute inset-x-[-50%] bottom-0 h-[55%] origin-bottom [transform:perspective(600px)_rotateX(62deg)] bg-[linear-gradient(rgb(115_253_255/0.22)_1px,transparent_1px),linear-gradient(90deg,rgb(115_253_255/0.22)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_top,black,transparent_85%)]" />
      <ParticleNetwork />
      <Spotlight className="top-0 left-1/2" />
      {/* Keeps the headline readable on top of the moving network. */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_22%_50%,rgb(7_24_35/0.82),transparent)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-20 px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 xl:grid-cols-[0.92fr_1.08fr]">
        <div>
          <h1 className="glass beam-border text-soft inline-flex items-center gap-2.5 rounded-full px-5 py-2 text-sm font-medium sm:text-base">
            <span aria-hidden className="bg-accent-bright size-2 rounded-full shadow-[0_0_12px_3px_#22d3ee] motion-safe:animate-pulse" />
            Governing AI agents responsibly
          </h1>
          <h2 className="mt-8 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.02] font-extrabold tracking-[-0.035em] [perspective:800px]">
            <Line delay={0.05}>Build, Deploy &amp;</Line>
            <Line delay={0.2}>
              <span className={`${gradientText} drop-shadow-[0_0_30px_rgb(34_211_238/0.45)]`}>Command AI Agents</span>
            </Line>
            <Line delay={0.35}>With Confidence</Line>
          </h2>
          <p className="text-body mt-6 max-w-xl text-[17px] leading-relaxed">
            Scout is a governed AI platform for <strong className="text-frost font-semibold">governing AI agents responsibly</strong>,
            helping organizations confidently build, deploy, and command AI agents from a centralized Mission Control.
            Whether you&apos;re identifying your first AI use case, building intelligent agents, or transforming
            operational data into action, Scout provides the{" "}
            <strong className="text-frost font-semibold">governance, visibility, and control</strong> to make AI work —
            responsibly.
          </p>
          <p className="text-muted mt-4 max-w-xl text-[15px]">
            Trusted by teams adopting AI across enterprises, SaaS, and cloud-first organizations.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <HoverBorderGradient href={DEMO_URL}>
              Schedule a Demo <ArrowRight aria-hidden className="size-4" />
            </HoverBorderGradient>
            <a href={"/feature/agentstudio"} className="rounded-full border-[1.5px] border-slate-400/40 px-7 py-3 text-[15px] font-semibold text-slate-200 backdrop-blur transition hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/8">
              Explore the Platform
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {assurances.map((a) => (
              <li key={a} className="text-soft flex items-center gap-2 text-sm">
                <Check aria-hidden className="text-accent size-4" /> {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[660px]">
          <div aria-hidden className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgb(34_211_238/0.38),transparent_65%)] motion-safe:animate-pulse" />
          <div className="animate-float">
            <Tilt depth={16}>
              <div className="bg-navy-2/80 relative rounded-3xl p-3 shadow-[0_40px_90px_rgb(0_0_0/0.55)]">
                <Image
                  src="/images/gartner-badge.webp"
                  alt="Scout recognized as a Gartner Cool Vendor 2026 in the “Coolest Vendor Innovations in AI for IT Operations, 2026” report"
                  width={590}
                  height={471}
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 640px) 660px, 100vw"
                  className="h-auto w-full rounded-2xl"
                />
              </div>
            </Tilt>
          </div>
        </div>
      </div>
    </section>
  );
}
