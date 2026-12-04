"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Filter chip. The one pill-shaped control in the system.
 * Pressed state inverts to ink.
 */
const toggleVariants = cva(
  "group/toggle inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-pill border border-line bg-transparent text-ui whitespace-nowrap select-none transition-colors duration-150 outline-none hover:border-line-strong focus-visible:outline-3 focus-visible:outline-focus focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-40 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white data-[pressed]:border-ink data-[pressed]:bg-ink data-[pressed]:text-white [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
  {
    variants: {
      size: {
        default: "min-h-9 px-[1.1875rem] py-2",
        sm: "min-h-8 px-3 py-2 text-micro",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

function Toggle({
  className,
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ size, className }))}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
