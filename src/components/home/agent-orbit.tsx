"use client";

// Live version of the Mission Control org chart (custom component).
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const agents = [
  { id: "hadley", name: "Hadley", role: "Sales Manager" },
  { id: "dana", name: "Dana", role: "Marketing Manager" },
  { id: "sitterson", name: "Sitterson", role: "Finance Manager" },
  { id: "curt", name: "Curt", role: "Product Manager" },
  { id: "holden", name: "Holden", role: "IT Operations Manager" },
  { id: "phoebe", name: "Phoebe", role: "EHR Manager" },
  { id: "wendy", name: "Wendy", role: "Business Intelligence" },
  { id: "ronald", name: "Ronald", role: "PMO Manager" },
  { id: "truman", name: "Truman", role: "Special Projects Manager" },
  { id: "jules", name: "Jules", role: "HR Manager" },
  { id: "harbinger", name: "The Harbinger", role: "Compliance Manager" },
  { id: "marty", name: "Marty", role: "IT Development Manager" },
];

const RADIUS = 39; // percent of the square

// Rounded so the server and browser render identical style strings.
const points = agents.map((agent, i) => {
  const angle = (i / agents.length) * 2 * Math.PI - Math.PI / 2;
  return {
    ...agent,
    x: Number((50 + RADIUS * Math.cos(angle)).toFixed(3)),
    y: Number((50 + RADIUS * Math.sin(angle)).toFixed(3)),
  };
});

export function AgentOrbit() {
  const [paused, setPaused] = useState(false);
  // Rotation also pauses while the orbit is hovered, so a role is easy to read.
  const spin = cn(
    "motion-reduce:animate-none group-hover/orbit:[animation-play-state:paused]",
    paused && "[animation-play-state:paused]",
  );

  return (
    <>
      {/* Small screens: a readable grid instead of a shrunken orbit. */}
      <div className="md:hidden">
        <Director className="mx-auto w-32" />
        <ul className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {agents.map((a) => (
            <li key={a.id} className="glass flex flex-col items-center rounded-2xl p-4 text-center">
              <Image src={`/images/agents/${a.id}.webp`} alt="" width={64} height={64} className="size-16 rounded-full" />
              <span className="mt-2 text-sm font-semibold">{a.name}</span>
              <span className="text-muted text-[11px] tracking-wide uppercase">{a.role}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mx-auto hidden w-full max-w-[660px] md:block lg:max-w-[clamp(500px,calc(100dvh-14rem),620px)]">
        <div className="group/orbit relative aspect-square">
          <div aria-hidden className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgb(34_211_238/0.2),transparent_68%)]" />
          {/* Radar sweep */}
          <div aria-hidden className={cn("animate-sweep absolute inset-[11%] rounded-full bg-[conic-gradient(from_0deg,transparent_0_72%,rgb(34_211_238/0.04)_76%,rgb(115_253_255/0.35)_99.5%,transparent)] motion-reduce:hidden", paused && "[animation-play-state:paused]")} />
          {/* Sonar rings from the Director */}
          <div aria-hidden className={cn("motion-reduce:hidden", paused && "hidden")}>
            <span className="border-accent/60 absolute inset-[38%] animate-ping rounded-full border [animation-duration:2.8s]" />
            <span className="border-accent/40 absolute inset-[38%] animate-ping rounded-full border [animation-delay:1.4s] [animation-duration:2.8s]" />
          </div>
          <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full" fill="none">
            <circle cx="50" cy="50" r={RADIUS} stroke="#73fdff" strokeOpacity="0.35" strokeWidth="0.2" strokeDasharray="0.6 0.8" />
            <circle cx="50" cy="50" r="29" stroke="#fff" strokeOpacity="0.14" strokeWidth="0.15" />
            <circle cx="50" cy="50" r="19" stroke="#fff" strokeOpacity="0.1" strokeWidth="0.15" />
          </svg>

          <div className={cn("animate-orbit absolute inset-0", spin)}>
            <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full">
              {points.map((p) => (
                <line key={p.id} x1="50" y1="50" x2={p.x} y2={p.y} stroke="#73fdff" strokeOpacity="0.2" strokeWidth="0.15" strokeDasharray="0.8 0.8" />
              ))}
            </svg>
            <ul aria-label="AI agent managers">
              {points.map((p) => (
                <li key={p.id} className="absolute w-[10.5%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                  <div className={cn("animate-orbit-reverse group/agent relative", spin)}>
                    <Image
                      src={`/images/agents/${p.id}.webp`}
                      alt=""
                      width={70}
                      height={70}
                      className="aspect-square w-full rounded-full shadow-[0_0_0_2px_rgb(115_253_255/0.25),0_8px_20px_rgb(0_0_0/0.5)] transition-transform group-hover/agent:scale-115"
                    />
                    <div className="absolute top-full left-1/2 mt-1.5 w-24 -translate-x-1/2 text-center">
                      <p className="text-xs font-semibold">{p.name}</p>
                      <p className="text-muted text-[9px] leading-tight tracking-wide uppercase">{p.role}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <Director className="absolute top-1/2 left-1/2 w-[21%] -translate-x-1/2 -translate-y-1/2" />
        </div>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          className="text-muted mx-auto mt-4 flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs hover:text-white motion-reduce:hidden"
        >
          {paused ? <Play aria-hidden className="size-3" /> : <Pause aria-hidden className="size-3" />}
          {paused ? "Resume orbit" : "Pause orbit"}
        </button>
      </div>
    </>
  );
}

function Director({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Image
        src="/images/agents/director.webp"
        alt=""
        width={208}
        height={208}
        className="aspect-square w-full rounded-full shadow-[0_0_0_2px_#22d3ee,0_0_50px_rgb(34_211_238/0.45)]"
      />
      <div className="absolute inset-x-0 mt-2 text-center">
        <p className="text-sm font-semibold">The Director</p>
        <p className="text-muted text-[10px] tracking-widest uppercase">Chief of Staff</p>
      </div>
    </div>
  );
}
