import { Star } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Tilt } from "@/components/ui/tilt";

const badges = [
  { icon: "aws", title: "AWS Qualified Software", sub: "Verified Partner" },
  { icon: "hipaa", title: "HIPAA Compliant", sub: "Healthcare Ready" },
  { icon: "soc2", title: "SOC 2 Type II", sub: "Certified" },
  { icon: "trustpilot", title: "Trustpilot", sub: "4.6 / 5", stars: true },
];

export function TrustBadges() {
  return (
    <section aria-labelledby="trust-heading" className="mx-auto max-w-7xl px-6 pt-6 pb-16">
      <h2 id="trust-heading" className="text-muted flex items-center gap-4 text-[11px] font-semibold tracking-[0.25em] uppercase before:h-px before:flex-1 before:bg-linear-to-r before:from-transparent before:to-white/20 after:h-px after:flex-1 after:bg-linear-to-l after:from-transparent after:to-white/20">
        Trusted and certified
      </h2>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {badges.map((b, i) => (
          <li key={b.title}>
            <Reveal delay={i * 0.1} className="h-full">
              <Tilt depth={14} className="h-full">
                <SpotlightCard className="flex h-full items-center gap-4 rounded-3xl p-5">
                  <Image src={`/images/${b.icon}.svg`} alt="" width={56} height={56} className="size-14 object-contain" />
                  <div>
                    <p className="text-[15px] font-semibold">{b.title}</p>
                    <p className="text-muted flex items-center gap-1.5 text-[13px]">
                      {b.stars && (
                        <span aria-hidden className="flex">
                          {Array.from({ length: 5 }, (_, s) => (
                            <Star key={s} className="size-3 fill-amber-500 text-amber-500" />
                          ))}
                        </span>
                      )}
                      {b.sub}
                    </p>
                  </div>
                </SpotlightCard>
              </Tilt>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
