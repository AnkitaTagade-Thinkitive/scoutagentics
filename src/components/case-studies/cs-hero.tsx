// "Story wall" (custom): real case study pictures drift in three rows on a tilted 3D plane
// behind the heading. Decorative: the same stories are listed below.
import { House } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { gradientText } from "@/components/home/section-heading";
import { caseImage, caseStudies } from "@/data/case-studies";
import { DEMO_URL } from "@/data/site";
import { cn } from "@/lib/utils";

const rows = [0, 1, 2].map((row) => caseStudies.filter((_, i) => i % 3 === row).slice(0, 8));

export function CsHero({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-14">
      <style>{`@keyframes cs-drift { to { transform: translate3d(-50%, 0, 0) } }`}</style>
      <div aria-hidden className="pointer-events-none absolute inset-0 [perspective:1100px]">
        <div className="absolute inset-x-[-18%] top-[-4%] flex flex-col gap-4 [transform:rotateX(22deg)_rotateZ(-7deg)]">
          {rows.map((row, r) => (
            <div key={r} className="flex w-max will-change-transform motion-safe:animate-[cs-drift_70s_linear_infinite]" style={{ animationDuration: `${70 + r * 14}s`, animationDirection: r % 2 ? "reverse" : "normal" }}>
              {/* Drawn twice so the loop has no seam. */}
              {[...row, ...row].map((story, i) => (
                <span key={i} className="relative mr-4 block h-36 w-56 shrink-0 overflow-hidden rounded-2xl border border-cyan-200/30 sm:h-44 sm:w-68">
                  <Image src={caseImage(story.id)} alt="" fill sizes="272px" className="object-cover" />
                </span>
              ))}
            </div>
          ))}
        </div>
        {/* Darkens the middle so the heading stays easy to read. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_52%,rgb(7_24_35/0.96),rgb(7_24_35/0.78)_55%,rgb(7_24_35/0.45))]" />
        <div className="to-navy absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <nav aria-label="Breadcrumb" className="animate-rise">
          <ol className="text-muted flex items-center justify-center gap-2 text-sm">
            <li>
              <Link href="/" className="flex items-center gap-1.5 hover:text-white">
                <House aria-hidden className="size-4" /> Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="font-semibold text-white">Case Studies</li>
          </ol>
        </nav>
        <h1 className="animate-rise mt-7 text-3xl sm:text-[2.75rem] lg:text-[3.125rem] leading-[1.08] font-extrabold tracking-tight text-balance">
          Customer Case Studies <span className={cn(gradientText, "pb-1")}>& Success Stories</span>
        </h1>
        <p className="text-soft mt-5 text-xl font-medium">Stories of Strategic Impact</p>
        <a href={DEMO_URL} className="from-sky-cta to-cyan-cta mt-7 inline-block rounded-full bg-gradient-to-r px-8 py-3.5 font-semibold shadow-[0_0_40px_rgb(14_165_233/0.6)] transition hover:-translate-y-0.5">
          Take a Product Tour
        </a>
        {children}
      </div>
    </section>
  );
}
