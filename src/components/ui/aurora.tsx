// Drifting northern-lights glow in the Scout palette (inspired by Aceternity "aurora-background").
import { cn } from "@/lib/utils";

export function Aurora({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="animate-aurora absolute -top-1/4 left-[-10%] h-[70%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgb(14_165_233/0.45),transparent)] blur-2xl" />
      <div className="animate-aurora-slow absolute top-[5%] right-[-15%] h-[75%] w-[60%] rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/0.38),transparent)] blur-2xl" />
      <div className="animate-aurora absolute bottom-[-30%] left-[25%] h-[70%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgb(45_212_191/0.32),transparent)] blur-2xl [animation-delay:-7s]" />
    </div>
  );
}
