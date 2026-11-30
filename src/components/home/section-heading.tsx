import { BlurWords } from "@/components/ui/blur-words";
import { cn } from "@/lib/utils";

export const gradientText =
  "bg-[linear-gradient(90deg,#73fdff,#22d3ee,#0ea5e9,#2dd4bf,#73fdff)] bg-[length:300%_auto] bg-clip-text text-transparent animate-gradient-flow";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  after,
  description,
  className,
  compact = false,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  after?: string;
  description?: string;
  className?: string;
  /** Smaller type, for the closing banner at the bottom of a page. */
  compact?: boolean;
}) {
  return (
    <div className={cn("mx-auto max-w-4xl text-center", className)}>
      {eyebrow && <p className={cn("text-accent font-semibold tracking-[0.2em] uppercase", compact ? "mb-2 text-xs" : "mb-4 text-sm")}>{eyebrow}</p>}
      <h2 className="text-3xl leading-[1.12] font-bold tracking-tight text-balance sm:text-[2.75rem]">
        <BlurWords
          parts={[
            { text: title },
            // Each accent word carries its own gradient so the blur reveal does not hide it.
            ...(accent ? [{ text: accent, className: gradientText }] : []),
            ...(after ? [{ text: after }] : []),
          ]}
        />
      </h2>
      {description && <p className={cn("text-body mx-auto max-w-2xl leading-relaxed", compact ? "mt-3 text-[15px]" : "mt-6 text-base sm:text-lg")}>{description}</p>}
    </div>
  );
}
