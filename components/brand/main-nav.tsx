import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

type MainNavProps = {
  items: NavItem[];
  /** href of the current item; rendered in wine, bold. */
  activeHref?: string;
  className?: string;
};

/** Horizontal category nav. Centred on desktop, scrolls on mobile. */
function MainNav({ items, activeHref, className }: MainNavProps) {
  return (
    <nav
      aria-label="Categorías principales"
      data-slot="main-nav"
      className={cn(
        "flex gap-5 overflow-x-auto px-4 pb-2.5 text-meta [scrollbar-width:none] sm:justify-center sm:gap-8 sm:px-[3%] sm:pb-4 sm:text-ui",
        className
      )}
    >
      {items.map((item) => {
        const isActive = item.href === activeHref;
        const base =
          "flex min-h-9 shrink-0 items-center py-1 whitespace-nowrap transition-colors hover:text-wine";
        const active = isActive ? "font-bold text-wine" : "text-ink";
        return item.external ? (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener"
            className={cn(base, active)}
          >
            {item.label} <span aria-hidden="true">&nbsp;↗</span>
          </a>
        ) : (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(base, active)}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export { MainNav };
