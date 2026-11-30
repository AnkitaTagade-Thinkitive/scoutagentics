"use client";

// A diagram on a white panel (they are drawn for light backgrounds). Clicking opens it large,
// because their small print is hard to read at column width.
import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

export function ZoomImage({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          dialogRef.current?.showModal();
        }}
        className="group/zoom relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-white p-2"
      >
        <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 64rem) 800px, 100vw" className="h-auto w-full transition-transform duration-500 group-hover/zoom:scale-[1.02]" />
        <span className="bg-ink/90 absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-white shadow-lg">
          <Maximize2 aria-hidden className="size-3.5" /> Enlarge
        </span>
      </button>
      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClose={() => setOpen(false)}
        // A click on the dark area around the picture closes it.
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="bg-ink m-auto max-h-[94dvh] w-[96vw] max-w-[1600px] overflow-auto rounded-2xl border border-white/20 p-3 text-white backdrop:bg-black/80"
      >
        <div className="sticky top-0 left-0 z-10 mb-2 flex justify-end">
          <button type="button" onClick={() => dialogRef.current?.close()} className="flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-black/70 px-4 py-2 text-sm font-semibold">
            <X aria-hidden className="size-4" /> Close
          </button>
        </div>
        {/* Kept at a readable width, so small screens can scroll across the diagram. */}
        {open && <Image src={src} alt={alt} width={width} height={height} sizes="1600px" loading="eager" className="h-auto w-full min-w-[900px] rounded-lg bg-white" />}
      </dialog>
    </>
  );
}
