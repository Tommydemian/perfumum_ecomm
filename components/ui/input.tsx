import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "@/lib/utils";

/** Boxed text input: white field, 1px line border, 44px tall, square. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "min-h-control-sm w-full min-w-0 rounded-none border border-line bg-white px-3 py-2 text-body-sm text-ink transition-colors outline-none placeholder:text-ink-muted hover:border-line-strong focus-visible:outline-3 focus-visible:outline-focus focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:bg-surface-1 disabled:opacity-60 aria-invalid:border-error",
        className
      )}
      {...props}
    />
  );
}

export { Input };
