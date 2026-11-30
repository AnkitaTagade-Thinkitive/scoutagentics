"use client";

// "Command table" (custom): the workforce stands on a 3D holographic table that can be
// dragged to spin. Positions are projected in code, so nothing relies on CSS 3D stacking.
import { Pause, Play, Rotate3d } from "lucide-react";
import { useInView } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { agentImage, director, managers, type Agent } from "@/data/workforce";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

const round = (n: number) => Number(n.toFixed(3));
/** Table centre and radii, as percentages of the square stage. */
const CX = 50;
const CY = 61;
const RX = 41;
const RY = 20;
/** Starts half a step round, so no agent begins hidden straight behind the Director. */
const START = Math.PI / 12;
/** Pins are laid out at their nearest (largest) size and only ever scaled down, which keeps them sharp. */
const NEAR = 1.1;
/** Radians per millisecond when nothing is touching the table. */
const IDLE_SPEED = 0.00012;

function project(index: number, spin: number) {
  const angle = (index / managers.length) * Math.PI * 2 + START + spin;
  const depth = (Math.sin(angle) + 1) / 2; // 0 = far side, 1 = near side
  return {
    x: round(CX + RX * Math.cos(angle)),
    y: round(CY + RY * Math.sin(angle)),
    scale: round((0.62 + depth * 0.48) / NEAR),
    opacity: round(0.55 + depth * 0.45),
    z: 10 + Math.round(depth * 40),
  };
}

/**
 * Moves a pin with a transform, which the GPU can place between pixels. Animating left/top
 * snaps to whole pixels, and at this slow speed that looks like stuttering.
 * The stage is a square size container, so 1cqw is 1% of both its width and its height.
 */
const place = (p: ReturnType<typeof project>) => `translate3d(${p.x}cqw, ${p.y}cqw, 0) translate(-50%, -100%) scale(${p.scale})`;

export function CommandTable() {
  const stageRef = useRef<HTMLDivElement>(null);
  const pinRefs = useRef<(HTMLLIElement | null)[]>([]);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const spin = useRef(0);
  const velocity = useRef(IDLE_SPEED);
  const drag = useRef<{ x: number; time: number; moved: number } | null>(null);
  const hovering = useRef(false);
  const [selected, setSelected] = useState<Agent>(director);
  const [paused, setPaused] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const inView = useInView(stageRef);

  const draw = useCallback(() => {
    managers.forEach((_, i) => {
      const p = project(i, spin.current);
      const pin = pinRefs.current[i];
      if (pin) {
        pin.style.transform = place(p);
        pin.style.opacity = String(p.opacity);
        if (pin.style.zIndex !== String(p.z)) pin.style.zIndex = String(p.z);
      }
      lineRefs.current[i]?.setAttribute("x2", String(p.x));
      lineRefs.current[i]?.setAttribute("y2", String(p.y));
    });
  }, []);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 50);
      last = now;
      if (!drag.current) {
        // A flick coasts, then settles back to the idle speed (or to rest while being read).
        const target = paused || hovering.current ? 0 : IDLE_SPEED;
        velocity.current += (target - velocity.current) * Math.min(1, elapsed / 500);
        spin.current += velocity.current * elapsed;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, paused, draw]);

  // Keyboard focus swings that agent to the front, so it is never hidden while selected.
  const bringForward = (i: number) => {
    spin.current = Math.PI / 2 - START - (i / managers.length) * Math.PI * 2;
    velocity.current = 0;
    hovering.current = true;
    draw();
  };

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, time: e.timeStamp, moved: 0 };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    d.x = e.clientX;
    d.moved += Math.abs(dx);
    // Capture only once it is clearly a drag, so a plain tap still reaches the agent button.
    if (d.moved > 6 && !e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
    const turn = -dx * 0.006;
    spin.current += turn;
    const since = Math.max(8, e.timeStamp - d.time);
    d.time = e.timeStamp;
    velocity.current = Math.max(-0.004, Math.min(0.004, turn / since));
    draw();
  };

  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div className="relative mx-auto w-full max-w-[640px]">
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={(e) => (hovering.current = e.pointerType === "mouse")}
        onPointerLeave={() => {
          hovering.current = false;
          if (drag.current && drag.current.moved <= 6) endDrag();
        }}
        onBlur={() => (hovering.current = false)}
        className="relative aspect-square cursor-grab touch-pan-y select-none active:cursor-grabbing"
        style={{ containerType: "inline-size" }}
      >
        <div aria-hidden className="absolute inset-x-0 top-[30%] bottom-0 bg-[radial-gradient(ellipse_at_50%_52%,rgb(34_211_238/0.28),transparent_66%)]" />
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full" fill="none">
          {/* Table body */}
          <ellipse cx={CX} cy={CY + 5} rx={48} ry={25} fill="#06141e" fillOpacity="0.7" stroke="#22d3ee" strokeOpacity="0.25" strokeWidth="0.25" />
          <ellipse cx={CX} cy={CY} rx={48} ry={25} fill="#09222e" fillOpacity="0.75" stroke="#73fdff" strokeOpacity="0.7" strokeWidth="0.35" />
          <ellipse cx={CX} cy={CY} rx={RX} ry={RY} stroke="#73fdff" strokeOpacity="0.45" strokeWidth="0.25" strokeDasharray="0.7 1" />
          <ellipse cx={CX} cy={CY} rx={28} ry={13.6} stroke="#fff" strokeOpacity="0.16" strokeWidth="0.2" />
          <ellipse cx={CX} cy={CY} rx={15} ry={7.3} fill="#22d3ee" fillOpacity="0.12" stroke="#73fdff" strokeOpacity="0.6" strokeWidth="0.3" />
          {managers.map((a, i) => {
            const p = project(i, 0);
            return (
              <g key={a.id}>
                <line
                  ref={(el) => {
                    lineRefs.current[i] = el;
                  }}
                  x1={CX} y1={CY} x2={p.x} y2={p.y}
                  stroke={selected.id === a.id ? "#73fdff" : "#22d3ee"}
                  strokeOpacity={selected.id === a.id ? 1 : 0.28}
                  strokeWidth={selected.id === a.id ? 0.6 : 0.2}
                />
              </g>
            );
          })}
        </svg>

        {/* The Director's light column */}
        <div aria-hidden className="absolute bottom-[39%] left-1/2 h-[46%] w-[24%] -translate-x-1/2 bg-[linear-gradient(to_top,rgb(115_253_255/0.4),transparent)] [clip-path:polygon(28%_100%,72%_100%,100%_0,0_0)]" />

        <ul aria-label="AI workforce. Choose an agent to see their role.">
          <li className="absolute top-[37%] left-1/2 z-[28] w-[24%] -translate-x-1/2 -translate-y-1/2">
            <button type="button" onClick={() => setSelected(director)} aria-pressed={selected.id === director.id} className="animate-float block w-full cursor-pointer rounded-full">
              <Image
                src={agentImage(director.id)}
                alt=""
                width={220}
                height={220}
                loading="eager"
                fetchPriority="high"
                draggable={false}
                className="aspect-square w-full rounded-full shadow-[0_0_0_3px_#22d3ee,0_0_60px_rgb(34_211_238/0.7)]"
              />
              <span className="sr-only">{`${director.name}, ${director.role}`}</span>
            </button>
          </li>
          {managers.map((a, i) => {
            const p = project(i, 0);
            const on = selected.id === a.id;
            return (
              <li
                key={a.id}
                ref={(el) => {
                  pinRefs.current[i] = el;
                }}
                className="absolute top-0 left-0 w-[14.3%] will-change-[transform,opacity]"
                style={{ transform: place(p), opacity: p.opacity, zIndex: p.z, transformOrigin: "50% 100%" }}
              >
                <button type="button" onClick={() => setSelected(a)} onFocus={(e) => e.currentTarget.matches(":focus-visible") && bringForward(i)} aria-pressed={on} className="flex w-full cursor-pointer flex-col items-center rounded-full">
                  <Image
                    src={agentImage(a.id)}
                    alt=""
                    width={128}
                    height={128}
                    draggable={false}
                    className={cn(
                      "aspect-square w-full rounded-full transition-shadow",
                      on ? "shadow-[0_0_0_3px_#73fdff,0_0_30px_#22d3ee]" : "shadow-[0_0_0_2px_rgb(115_253_255/0.4),0_6px_18px_rgb(0_0_0/0.6)]",
                    )}
                  />
                  <span className="mt-0.5 text-[2.65cqw] leading-none font-semibold whitespace-nowrap [text-shadow:0_1px_6px_#000]">{a.name}</span>
                  <span className="sr-only">{`, ${a.role}`}</span>
                  {/* Hologram stem down to the table */}
                  <span aria-hidden className="h-[2.9cqw] w-px bg-[linear-gradient(#73fdff,transparent)]" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div aria-live="polite" className="glass bg-navy-2! relative z-[60] -mt-[4%] flex items-center gap-4 rounded-2xl p-4">
        <Image src={agentImage(selected.id)} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full ring-2 ring-cyan-300/60" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg leading-tight font-bold">{selected.name}</p>
          <p className="text-accent-soft truncate text-xs tracking-[0.16em] uppercase">{selected.role}</p>
        </div>
        {!reduceMotion && (
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? "Resume the spinning table" : "Pause the spinning table"}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20 hover:bg-white/10"
          >
            {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
          </button>
        )}
      </div>
      <p className="text-muted mt-3 flex items-center justify-center gap-2 text-xs">
        <Rotate3d aria-hidden className="size-4" /> Drag to spin the table. Tap an agent to meet them.
      </p>
    </div>
  );
}
