import { ArrowRight } from "lucide-react";
import { Aurora } from "@/components/ui/aurora";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { Meteors } from "@/components/ui/meteors";
import { ParticleNetwork } from "@/components/ui/particle-network";
import { DEMO_URL } from "@/data/site";
import { SectionHeading } from "./section-heading";

export function TakeControl() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="beam-border bg-ink/85 relative overflow-hidden rounded-[2rem] border border-white/10 px-6 py-12 text-center shadow-[0_0_80px_rgb(34_211_238/0.2)]">
        <Aurora />
        <ParticleNetwork className="opacity-50" />
        <Meteors />
        <div className="relative flex flex-col items-center">
          <SectionHeading
            compact
            title="Take Control of"
            accent="Your AI"
            description="Transform your organization with governed AI that scales responsibly."
          />
          <HoverBorderGradient href={DEMO_URL} className="mt-6">
            Schedule a Demo <ArrowRight aria-hidden className="size-4" />
          </HoverBorderGradient>
        </div>
      </div>
    </section>
  );
}
