"use client";

// Adapted from Aceternity UI "background-beams". Fewer beams, Scout colours, deterministic
// timing, and the animation only runs while on screen and when motion is allowed.
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const paths = [
  "M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875",
  "M-359 -213C-359 -213 -291 192 173 319C637 446 705 851 705 851",
  "M-338 -237C-338 -237 -270 168 194 295C658 422 726 827 726 827",
  "M-317 -261C-317 -261 -249 144 215 271C679 398 747 803 747 803",
  "M-296 -285C-296 -285 -228 120 236 247C700 374 768 779 768 779",
  "M-275 -309C-275 -309 -207 96 257 223C721 350 789 755 789 755",
  "M-254 -333C-254 -333 -186 72 278 199C742 326 810 731 810 731",
  "M-233 -357C-233 -357 -165 48 299 175C763 302 831 707 831 707",
  "M-212 -381C-212 -381 -144 24 320 151C784 278 852 683 852 683",
  "M-191 -405C-191 -405 -123 0 341 127C805 254 873 659 873 659",
  "M-170 -429C-170 -429 -102 -24 362 103C826 230 894 635 894 635",
  "M-149 -453C-149 -453 -81 -48 383 79C847 206 915 611 915 611",
  "M-128 -477C-128 -477 -60 -72 404 55C868 182 936 587 936 587",
  "M-107 -501C-107 -501 -39 -96 425 31C889 158 957 563 957 563",
  "M-86 -525C-86 -525 -18 -120 446 7C910 134 978 539 978 539",
  "M-65 -549C-65 -549 3 -144 467 -17C931 110 999 515 999 515",
  "M-44 -573C-44 -573 24 -168 488 -41C952 86 1020 491 1020 491",
];

export function BackgroundBeams({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const running = inView && !reduceMotion;

  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      <svg className="h-full w-full" viewBox="0 0 696 316" preserveAspectRatio="xMidYMid slice" fill="none">
        {paths.map((d, i) => (
          <g key={d}>
            <path d={d} stroke="#73fdff" strokeOpacity="0.06" strokeWidth="0.5" />
            {running && <path d={d} stroke={`url(#beam-${i})`} strokeOpacity="0.6" strokeWidth="0.8" />}
          </g>
        ))}
        {running && (
          <defs>
            {paths.map((d, i) => (
              <motion.linearGradient
                key={d}
                id={`beam-${i}`}
                initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
                animate={{ x1: ["0%", "100%"], x2: ["0%", "95%"], y1: ["0%", "100%"], y2: ["0%", `${93 + (i % 8)}%`] }}
                transition={{ duration: 10 + ((i * 7) % 10), delay: (i * 3) % 10, ease: "easeInOut", repeat: Infinity }}
              >
                <stop stopColor="#73fdff" stopOpacity="0" />
                <stop stopColor="#73fdff" />
                <stop offset="32.5%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#0c6983" stopOpacity="0" />
              </motion.linearGradient>
            ))}
          </defs>
        )}
      </svg>
    </div>
  );
}
