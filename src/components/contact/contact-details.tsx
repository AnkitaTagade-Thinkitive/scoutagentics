"use client";

// Phone, e-mail and address as three glowing cards that light up under the cursor.
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { MAP_URL, OFFICE_ADDRESS, SALES_EMAIL, SALES_PHONE, SALES_PHONE_HREF } from "@/data/contact";
import { cn } from "@/lib/utils";

const channels: { title: string; prefix?: string; value: string; href: string; icon: LucideIcon; tile: string; external?: boolean }[] = [
  { title: "Phone", prefix: "Sales: ", value: SALES_PHONE, href: SALES_PHONE_HREF, icon: Phone, tile: "from-[#22d3ee] to-[#0369a1] shadow-[0_0_30px_rgb(34_211_238/0.55)]" },
  { title: "E-mail", value: SALES_EMAIL, href: `mailto:${SALES_EMAIL}`, icon: Mail, tile: "from-[#38bdf8] to-[#4338ca] shadow-[0_0_30px_rgb(56_189_248/0.55)]" },
  { title: "Address", value: OFFICE_ADDRESS, href: MAP_URL, icon: MapPin, tile: "from-[#2dd4bf] to-[#0f766e] shadow-[0_0_30px_rgb(45_212_191/0.55)]", external: true },
];

export function ContactDetails() {
  return (
    <ul className="mt-9 space-y-4">
      {channels.map((c) => (
        <li key={c.title} className="transition-transform duration-300 hover:translate-x-2 motion-reduce:transform-none">
          <SpotlightCard className="rounded-2xl bg-[#082330]/75! backdrop-blur-md">
            <div className="relative flex items-start gap-4 p-4 sm:p-5">
              <span className={cn("grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br transition-transform duration-300 group-hover/spot:scale-110 group-hover/spot:-rotate-6", c.tile)}>
                <c.icon aria-hidden className="size-6" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-accent-soft text-xs font-bold tracking-[0.2em] uppercase">{c.title}</h3>
                <p className="mt-1.5 text-base leading-snug font-semibold sm:text-lg">
                  {c.prefix}
                  <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="hover:text-accent-bright [overflow-wrap:anywhere] underline-offset-4 transition-colors hover:underline">
                    {c.value}
                    {c.external && (
                      <>
                        <ArrowUpRight aria-hidden className="text-accent ml-1 inline size-4" />
                        <span className="sr-only"> (opens in Maps)</span>
                      </>
                    )}
                  </a>
                </p>
              </div>
              <CopyButton value={c.value} label={c.title} />
            </div>
          </SpotlightCard>
        </li>
      ))}
    </ul>
  );
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("done");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2200);
  };

  return (
    <div className="relative shrink-0">
      <button type="button" onClick={copy} aria-label={`Copy ${label.toLowerCase()}`} className="text-soft grid size-10 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/5 transition-colors hover:border-cyan-300/60 hover:bg-cyan-400/15 hover:text-white">
        {state === "done" ? <Check aria-hidden className="text-accent-bright size-4" /> : <Copy aria-hidden className="size-4" />}
      </button>
      <span role="status" className="bg-ink absolute top-1/2 right-full mr-2 -translate-y-1/2 rounded-md border border-cyan-300/40 px-2 py-1 text-xs whitespace-nowrap empty:hidden">
        {state === "done" ? "Copied" : state === "failed" ? "Could not copy" : ""}
      </span>
    </div>
  );
}
