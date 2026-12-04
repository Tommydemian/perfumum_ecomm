import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Page-width container: 1440px max, 4% gutters on desktop, 16px on mobile. */
function Container({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="container"
      className={cn("mx-auto w-full max-w-page px-4 sm:px-gutter", className)}
      {...props}
    />
  );
}

const sectionVariants = cva("w-full", {
  variants: {
    tone: {
      paper: "bg-paper",
      "surface-1": "bg-surface-1",
      "surface-4": "bg-surface-4",
      ink: "bg-ink text-on-ink",
    },
    spacing: {
      default: "py-section-sm sm:py-section",
      tight: "py-6 sm:py-9",
      none: "",
    },
    divider: {
      none: "",
      top: "border-t border-line",
    },
  },
  defaultVariants: {
    tone: "paper",
    spacing: "default",
    divider: "none",
  },
});

type SectionProps = React.ComponentProps<"section"> &
  VariantProps<typeof sectionVariants> & { contained?: boolean };

/** Vertical rhythm for page blocks: 52px desktop / 32px mobile. */
function Section({
  className,
  tone,
  spacing,
  divider,
  contained = true,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-slot="section"
      className={cn(sectionVariants({ tone, spacing, divider }), className)}
      {...props}
    >
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}

export { Container, Section, sectionVariants };
