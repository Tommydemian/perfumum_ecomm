import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Small uppercase line that precedes a heading.
 * 10px, bold, 0.2em tracking. Never larger than 10px: past that it's a title.
 */
function Eyebrow({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="eyebrow"
      className={cn(
        "m-0 font-sans text-micro font-bold tracking-label text-ink uppercase",
        className
      )}
      {...props}
    />
  );
}

export { Eyebrow };
