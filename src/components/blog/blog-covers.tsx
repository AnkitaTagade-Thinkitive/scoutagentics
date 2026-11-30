"use client";

// Covers for the featured stage (custom). An article that has no picture yet gets one built
// around its icon.
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** The article's own picture, held still, with a passing scan light. */
export function PictureCover({ src, alt = "" }: { src: string; alt?: string }) {
  const still = usePrefersReducedMotion();
  return (
    <>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover" />
      {!still && (
        <motion.span
          className="via-accent-bright/35 absolute inset-y-0 w-1/4 -skew-x-12 bg-linear-to-r from-transparent to-transparent mix-blend-screen"
          animate={{ left: ["-35%", "125%"] }}
          transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
        />
      )}
    </>
  );
}

/** A radar sweep around the article's icon. */
export function IconCover({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_center,rgb(12_105_131/0.75),#06141e_70%)]">
      <div className="absolute inset-0 bg-[linear-gradient(rgb(115_253_255/0.1)_1px,transparent_1px),linear-gradient(90deg,rgb(115_253_255/0.1)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="relative aspect-square h-[88%]">
        {[0, 18, 33].map((inset) => (
          <span key={inset} className="border-accent/40 absolute rounded-full border" style={{ inset: `${inset}%` }} />
        ))}
        <span className="animate-sweep absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0_70%,rgb(115_253_255/0.5)_99.5%,transparent)] [animation-duration:4s] motion-reduce:hidden" />
        <span className="absolute inset-0 grid place-items-center">
          <Icon className="text-accent-bright size-[30%] drop-shadow-[0_0_30px_rgb(34_211_238/0.8)]" strokeWidth={1.2} />
        </span>
      </div>
    </div>
  );
}
