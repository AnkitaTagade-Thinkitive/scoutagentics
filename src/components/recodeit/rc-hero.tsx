import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { gradientText } from "@/components/home/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { DEMO_URL } from "@/data/site";
import { cn } from "@/lib/utils";
import { CrtRecoder } from "./crt-recoder";

const points = ["Full legacy visibility", "Automated docs & mapping", "Humans in the loop"];

export function RcHero() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-10 lg:pt-36">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        <div className="animate-rise text-center lg:text-left">
          <div className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2">
            <span aria-hidden className="size-2 animate-pulse rounded-full bg-amber-300 shadow-[0_0_10px_#fcd34d]" />
            <h1 className="text-sm font-semibold tracking-wide">RecodeIT</h1>
          </div>
          <h2 className="mt-6 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.06] font-extrabold tracking-tight text-balance">
            Understand your mainframe applications <span className={cn(gradientText, "block pb-1")}>Modernize with confidence.</span>
          </h2>
          <p className="text-body mx-auto mt-6 max-w-xl text-base leading-relaxed sm:text-lg lg:mx-0">
            RecodeIT helps your team analyze legacy COBOL applications, uncover improvement opportunities, and plan your next steps—from upgrades and refactoring on the mainframe to language conversion.
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2.5 lg:justify-start">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2 font-medium">
                <span className="bg-accent text-ink grid size-5 place-items-center rounded-full">
                  <Check aria-hidden className="size-3.5" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a href={DEMO_URL} className="from-sky-cta to-cyan-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-7 py-3.5 font-semibold text-white shadow-[0_0_34px_rgb(14_165_233/0.5)] transition hover:-translate-y-0.5">
              Schedule a Demo <ArrowRight aria-hidden className="size-4" />
            </a>
            <a href="#how-it-works" className="glass rounded-full px-7 py-3.5 font-semibold transition hover:-translate-y-0.5">
              See How It Works
            </a>
          </div>
        </div>
        <CrtRecoder />
      </div>

      <div id="how-it-works" className="relative mx-auto mt-24 max-w-6xl scroll-mt-28">
        <Reveal>
          <div className="beam-border relative overflow-hidden rounded-[1.8rem] border border-cyan-300/30 shadow-[0_40px_100px_rgb(0_0_0/0.55),0_0_90px_rgb(34_211_238/0.22)]">
            <Image src="/images/recodeit/overview.webp" alt="RecodeIT analysing COBOL source files and generating plain-language documentation" width={2090} height={1176} sizes="(min-width: 72rem) 1152px, 100vw" className="h-auto w-full" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
