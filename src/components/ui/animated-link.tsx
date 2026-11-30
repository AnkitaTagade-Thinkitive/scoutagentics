/**
 * Adapted from Skiper UI "skiper40" animated link (https://skiper-ui.com).
 * Free version: attribution to Skiper UI is required (shown in the site footer).
 * Author: @gurvinder-singh02
 */
import { cn } from "@/lib/utils";

export function AnimatedLink({
  href,
  children,
  className,
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn(
        "relative inline-block transition-colors hover:text-white",
        "before:pointer-events-none before:absolute before:-bottom-0.5 before:left-0 before:h-px before:w-full before:bg-current before:content-['']",
        "before:origin-right before:scale-x-0 before:transition-transform before:duration-300 before:ease-[cubic-bezier(0.4,0,0.2,1)]",
        "hover:before:origin-left hover:before:scale-x-100 motion-reduce:before:transition-none",
        className,
      )}
    >
      {children}
    </a>
  );
}
