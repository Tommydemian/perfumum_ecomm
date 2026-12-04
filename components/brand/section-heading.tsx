import * as React from "react";
import { Eyebrow } from "@/components/brand/eyebrow";
import { Heading } from "@/components/brand/heading";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  /** Right-aligned action, bottom-aligned with the title. Drops below on mobile. */
  action?: React.ReactNode;
  /** Quiet note shown instead of (or next to) the action. */
  note?: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
};

/** Eyebrow + serif title, with an optional action on the opposite edge. */
function SectionHeading({
  eyebrow,
  title,
  action,
  note,
  as = "h2",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div
      data-slot="section-heading"
      className={cn(
        "mb-6 flex flex-col gap-3 sm:mb-7 sm:flex-row sm:items-end sm:justify-between sm:gap-5",
        className
      )}
    >
      <div className="min-w-0">
        {eyebrow ? <Eyebrow className="mb-3">{eyebrow}</Eyebrow> : null}
        <Heading as={as} level="h2" id={id}>
          {title}
        </Heading>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
      {note ? <p className="m-0 text-micro text-ink-muted">{note}</p> : null}
    </div>
  );
}

export { SectionHeading };
