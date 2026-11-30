import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { DEMO_URL } from "@/data/site";

const frames = Array.from({ length: 9 }, (_, i) => i);

export function PromiseCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="beam-border bg-ink relative overflow-hidden rounded-[2rem] border border-white/12 px-6 py-12 text-center shadow-[0_0_90px_rgb(34_211_238/0.25)]">
        {/* A tunnel of turning frames drawing the eye to the middle. */}
        <div aria-hidden className="absolute inset-0 grid place-items-center">
          {frames.map((i) => (
            <span key={i} className="animate-orbit-fast border-accent absolute rounded-[3rem] border-2" style={{ width: `${14 + i * 9}rem`, height: `${14 + i * 9}rem`, opacity: 0.55 - i * 0.055, animationDuration: `${14 + i * 3}s`, animationDirection: i % 2 ? "reverse" : "normal" }} />
          ))}
        </div>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_46%_55%_at_center,rgb(6_20_30/0.94),transparent)]" />
        <div className="relative flex flex-col items-center">
          <SectionHeading compact eyebrow="Ready to start?" title="See Scout's" accent="Promise Engine" after="in Action." description="Stop guessing if your AI is working. Start verifying with Promise Theory." />
          <p className="text-soft mt-1 text-[15px]">Get a personalized walkthrough of the platform today.</p>
          <HoverBorderGradient href={DEMO_URL} className="mt-6">
            Book a free demo <ArrowRight aria-hidden className="size-4" />
          </HoverBorderGradient>
        </div>
      </div>
    </section>
  );
}
