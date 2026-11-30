import { ArrowRight } from "lucide-react";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "./section-heading";

export function PromiseTheory() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="bg-ink relative isolate overflow-hidden rounded-[2rem] border border-white/10">
        <Reveal className="relative z-10 px-5 py-14 text-center sm:px-10">
          <BackgroundBeams className="-z-10 opacity-70" />
          <SectionHeading
            eyebrow="Built on a different philosophy"
            title="AI governance powered by"
            accent="Promise Theory"
            description="Scout's governance framework is powered by Promise Theory, enabling autonomous AI systems to operate through transparent behavioral contracts rather than rigid rules alone. The result is AI that's more explainable, more accountable, and better aligned with human intent."
          />
          <a href={"/promise-theory"} className="beam-border bg-accent/10 text-accent-bright hover:bg-accent/20 group relative mt-10 inline-flex items-center gap-2 rounded-full border border-white/10 px-7 py-3.5 font-semibold transition-colors">
            Explore the Scout Governance Framework
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
