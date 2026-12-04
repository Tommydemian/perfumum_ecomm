import * as React from "react";
import { Heading } from "@/components/brand/heading";
import { cn } from "@/lib/utils";

type SpecSectionProps = {
  id: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
};

/** One chapter of the reference page. The id is the sidebar anchor. */
function SpecSection({ id, title, intro, children }: SpecSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0 sm:py-14"
    >
      <Heading as="h2" level="h2" id={`${id}-title`} className="mb-4">
        {title}
      </Heading>
      {intro ? (
        <div className="mb-8 max-w-[62ch] text-body-sm text-ink-soft [&>p]:m-0 [&>p+p]:mt-3">
          {intro}
        </div>
      ) : null}
      {children}
    </section>
  );
}

type SpecGroupProps = {
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

/** A sub-block inside a chapter: small serif title plus content. */
function SpecGroup({ title, description, children, className }: SpecGroupProps) {
  return (
    <div className={cn("mt-10 first:mt-0", className)}>
      <Heading as="h3" level="h4" className="mb-2">
        {title}
      </Heading>
      {description ? (
        <p className="m-0 mb-4 max-w-[62ch] text-body-sm text-ink-soft">{description}</p>
      ) : null}
      {children}
    </div>
  );
}

type StageProps = React.ComponentProps<"div"> & {
  /** Caption under the stage, e.g. the variant name. */
  label?: string;
  tone?: "paper" | "surface-1" | "ink";
  padded?: boolean;
};

/** Framed area where a component is rendered in isolation. */
function Stage({ label, tone = "paper", padded = true, className, children, ...props }: StageProps) {
  const tones = {
    paper: "bg-paper",
    "surface-1": "bg-surface-1",
    ink: "bg-ink text-on-ink",
  };
  return (
    <figure className="m-0 min-w-0">
      <div
        className={cn(
          "overflow-x-auto border border-line",
          tones[tone],
          padded && "p-5 sm:p-7",
          className
        )}
        {...props}
      >
        {children}
      </div>
      {label ? (
        <figcaption className="mt-2 font-mono text-micro text-ink-muted">{label}</figcaption>
      ) : null}
    </figure>
  );
}

/** Inline token name in running text or tables. */
function Token({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded-none bg-surface-3 px-1.5 py-0.5 font-mono text-[0.6875rem] text-ink">
      {children}
    </code>
  );
}

type SpecTableProps = {
  head: string[];
  rows: React.ReactNode[][];
  className?: string;
};

/** Compact reference table with 1px cell rules, matching the prototype's report table. */
function SpecTable({ head, rows, className }: SpecTableProps) {
  return (
    <div className={cn("w-full overflow-x-auto", className)}>
      <table className="w-full border-collapse text-ui">
        <thead>
          <tr>
            {head.map((cell) => (
              <th
                key={cell}
                scope="col"
                className="border border-line bg-surface-1 px-3 py-2.5 text-left font-medium text-ink"
              >
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="border border-line px-3 py-2.5 align-top text-ink-soft first:text-ink"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { SpecSection, SpecGroup, Stage, Token, SpecTable };
