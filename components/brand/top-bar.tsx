import * as React from "react";
import { cn } from "@/lib/utils";

type TopBarProps = React.ComponentProps<"div"> & {
  /** Right-aligned action, usually a link-style button. */
  action?: React.ReactNode;
};

/** Olive utility strip above the header. 10px tracked uppercase. */
function TopBar({ className, children, action, ...props }: TopBarProps) {
  return (
    <div
      data-slot="top-bar"
      className={cn(
        "flex items-center justify-between gap-3 bg-olive px-4 py-2 text-micro tracking-wide text-white uppercase sm:px-gutter",
        className
      )}
      {...props}
    >
      <span className="min-w-0 truncate">{children}</span>
      {action ? <span className="shrink-0 normal-case tracking-normal">{action}</span> : null}
    </div>
  );
}

type BenefitsBarProps = {
  items: string[];
  className?: string;
};

/** Centred tinted strip listing shipping and service promises. */
function BenefitsBar({ items, className }: BenefitsBarProps) {
  return (
    <ul
      data-slot="benefits-bar"
      className={cn(
        "m-0 flex list-none flex-wrap items-center justify-center gap-x-2 gap-y-1 bg-surface-3 px-4 py-2 text-meta text-ink max-sm:text-micro",
        className
      )}
    >
      {items.map((item, index) => (
        <li key={item} className="flex items-center gap-2">
          {index > 0 ? (
            <span aria-hidden="true" className="px-2 max-sm:hidden">
              ·
            </span>
          ) : null}
          {item}
        </li>
      ))}
    </ul>
  );
}

export { TopBar, BenefitsBar };
