import { ArrowRight } from "lucide-react";
import { gradientText } from "@/components/home/section-heading";
import { DEMO_URL } from "@/data/site";
import { cn } from "@/lib/utils";
import { CommandTable } from "./command-table";

export function McHero() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-20 lg:pt-36">
      {/* Perspective floor grid running to the horizon. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[-50%] bottom-0 h-[55%] origin-bottom [background-image:linear-gradient(rgb(115_253_255/0.16)_1px,transparent_1px),linear-gradient(90deg,rgb(115_253_255/0.16)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_top,#000,transparent_85%)] [transform:perspective(500px)_rotateX(55deg)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        <div className="animate-rise text-center lg:text-left">
          <div className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2">
            <span aria-hidden className="bg-accent-bright size-2 animate-pulse rounded-full shadow-[0_0_10px_#73fdff]" />
            <h1 className="text-sm font-semibold tracking-wide">Mission Control, AI Workforce Hub</h1>
          </div>
          <h2 className="mt-6 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.02] font-extrabold tracking-tight text-balance">
            See Your <span className={cn(gradientText, "block")}>Entire AI Workforce</span> in Action
          </h2>
          <p className="text-body mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg lg:mx-0">
            Mission Control is the operational hub for your entire AI. It provides a live organizational view of every AI agent, showing how agents are structured across teams, departments, and business functions, and how they collaborate to support your organization. From a single dashboard, maintain complete visibility into your growing AI workforce — and simply click any agent to begin chatting.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a href={DEMO_URL} className="from-sky-cta to-cyan-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-7 py-3.5 font-semibold text-white shadow-[0_0_34px_rgb(14_165_233/0.5)] transition hover:-translate-y-0.5">
              Schedule a Demo <ArrowRight aria-hidden className="size-4" />
            </a>
            <a href="#views" className="glass rounded-full px-7 py-3.5 font-semibold transition hover:-translate-y-0.5">
              Explore the Platform
            </a>
          </div>
        </div>
        <CommandTable />
      </div>
    </section>
  );
}
