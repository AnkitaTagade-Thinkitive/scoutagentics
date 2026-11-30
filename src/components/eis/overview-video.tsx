"use client";

// "View Platform Overview": the same YouTube video as the live site, in a native dialog.
// The player is only loaded after the visitor asks for it.
import { Play, X } from "lucide-react";
import { useRef, useState } from "react";

const VIDEO = "https://www.youtube-nocookie.com/embed/9HclNHuzB7s?autoplay=1&mute=1&rel=0";

export function OverviewVideo({ label = "View Platform Overview" }: { label?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          ref.current?.showModal();
        }}
        className="group flex cursor-pointer items-center gap-3 rounded-full border-[1.5px] border-slate-400/40 py-1.5 pr-6 pl-1.5 text-[15px] font-semibold backdrop-blur transition hover:border-white/70 hover:bg-white/8"
      >
        <span className="bg-accent text-ink relative grid size-9 place-items-center rounded-full">
          <span className="border-accent absolute inset-0 animate-ping rounded-full border-2 motion-reduce:hidden" />
          <Play aria-hidden className="size-4 translate-x-px fill-current" />
        </span>
        {label}
      </button>
      <dialog
        ref={ref}
        aria-label="Platform overview video"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        className="bg-ink border-accent/50 m-auto w-[min(60rem,94vw)] overflow-visible rounded-2xl border p-2 shadow-[0_0_80px_rgb(34_211_238/0.4)] backdrop:bg-black/80"
      >
        <button type="button" aria-label="Close video" onClick={() => ref.current?.close()} className="bg-accent text-ink absolute -top-3 -right-3 grid size-9 cursor-pointer place-items-center rounded-full">
          <X aria-hidden className="size-5" />
        </button>
        {open && <iframe src={VIDEO} title="Scout platform overview" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="aspect-video w-full rounded-xl" />}
      </dialog>
    </>
  );
}
