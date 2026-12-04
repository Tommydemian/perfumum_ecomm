import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Notice. Quiet informational block, no icon, no border.
 * notice  tinted surface-3, 11px muted copy
 * error   bare wine-red text, for inline validation
 */
const alertVariants = cva("relative grid w-full gap-1 text-left text-meta", {
  variants: {
    variant: {
      notice: "bg-surface-3 p-3 text-ink-muted",
      error: "bg-transparent p-0 text-error",
    },
  },
  defaultVariants: {
    variant: "notice",
  },
});

function Alert({
  className,
  variant = "notice",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      data-slot="alert"
      role={variant === "error" ? "alert" : "status"}
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn("font-medium text-ink", className)}
      {...props}
    />
  );
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn("text-pretty [&_a]:underline [&_a]:underline-offset-3", className)}
      {...props}
    />
  );
}

export { Alert, AlertTitle, AlertDescription };
