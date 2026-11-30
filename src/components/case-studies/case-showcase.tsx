"use client";

/**
 * Expand-on-hover panels adapted from Skiper UI "skiper52" (https://skiper-ui.com).
 * Free version: attribution to Skiper UI is required (shown in the site footer).
 * Author: @gurvinder-singh02. Changes: linked case study cards, keyboard focus support,
 * a stacked layout on small screens, and CSS flex transitions.
 *
 * This is the one case study section used on every page; pages pass in only their own content.
 */
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/home/section-heading";

export type Story = {
  title: string;
  text: string;
  image: string;
  alt?: string;
  href: string;
  /** A short line some pages show above the title, such as "71%" with the caption "MTTR cut". */
  highlight?: string;
  caption?: string;
};

export function CaseShowcase({
  title,
  accent,
  after,
  description,
  stories,
}: {
  title: string;
  accent: string;
  after?: string;
  description: string;
  stories: Story[];
}) {
  const [active, setActive] = useState(0);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeading title={title} accent={accent} after={after} description={description} />
      <ul className="mt-12 flex flex-col gap-4 lg:h-[500px] lg:flex-row">
        {stories.map((s, i) => (
          <li
            key={s.href}
            onMouseEnter={() => setActive(i)}
            className={cn(
              "min-w-0 transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none lg:basis-0",
              active === i ? "lg:grow-[2.4]" : "lg:grow",
            )}
          >
            <a
              href={s.href}
              onFocus={() => setActive(i)}
              className={cn(
                "group relative flex h-full min-h-96 flex-col justify-end overflow-hidden rounded-3xl border border-white/14 transition-shadow duration-500",
                active === i && "beam-border shadow-[0_0_60px_rgb(34_211_238/0.35)]",
              )}
            >
              <Image src={s.image} alt={s.alt ?? ""} fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span aria-hidden className="from-ink via-ink/80 absolute inset-0 bg-linear-to-t via-45% to-transparent" />
              <span className="relative block p-6 sm:p-8">
                {s.highlight && (
                  <span className="text-accent-bright mb-2 block text-2xl leading-tight font-black tracking-tight">
                    {s.highlight}
                    {s.caption && <span className="text-soft ml-2 text-xs font-bold tracking-widest uppercase">{s.caption}</span>}
                  </span>
                )}
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <span className={cn("block transition-opacity duration-500", active === i ? "lg:opacity-100" : "lg:opacity-0")}>
                  <span className={cn("text-soft mt-3 block text-[15px] leading-relaxed", s.text.length > 150 ? "lg:line-clamp-5" : "lg:line-clamp-3")}>{s.text}</span>
                  <span className="text-accent mt-4 flex items-center gap-2 text-sm font-medium">
                    Read the full story <ArrowRight aria-hidden className="size-4" />
                  </span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <a href="/case-studies" className="bg-brand hover:bg-brand-dark inline-flex items-center gap-2 rounded-full px-7 py-3 text-[15px] font-semibold">
          Read more case studies <ArrowRight aria-hidden className="size-4" />
        </a>
      </div>
    </section>
  );
}
