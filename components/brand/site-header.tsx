import * as React from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { MainNav, type NavItem } from "@/components/brand/main-nav";
import { SearchField } from "@/components/brand/search-field";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  navItems: NavItem[];
  activeHref?: string;
  bagCount?: number;
  bagHref?: string;
  sticky?: boolean;
  className?: string;
};

/**
 * Sticky header: framed logo, underline search, bag with counter, then the
 * category nav. On mobile the search drops to its own row.
 */
function SiteHeader({
  navItems,
  activeHref,
  bagCount = 0,
  bagHref = "/bolsa",
  sticky = true,
  className,
}: SiteHeaderProps) {
  return (
    <header
      data-slot="site-header"
      className={cn(
        "z-20 border-b border-line bg-paper",
        sticky && "sticky top-0",
        className
      )}
    >
      <div className="mx-auto grid max-w-page grid-cols-[1fr_auto] items-center gap-x-3 gap-y-3 px-4 pt-3.5 pb-2.5 sm:flex sm:gap-5 sm:px-gutter sm:py-4 lg:gap-11">
        <Logo framed width={132} className="sm:hidden" />
        <Logo framed width={165} className="max-sm:hidden" />

        <div className="col-span-2 row-start-2 flex-1 sm:col-auto sm:row-auto">
          <SearchField />
        </div>

        <Link
          href={bagHref}
          className="col-start-2 row-start-1 flex items-center gap-1.5 text-body-sm whitespace-nowrap text-ink hover:text-wine sm:ml-auto"
        >
          Bolsa
          <span
            aria-label={`${bagCount} productos`}
            className="inline-grid size-6 place-items-center rounded-pill bg-surface-3 text-ui text-ink tabular-nums"
          >
            {bagCount}
          </span>
        </Link>
      </div>
      <MainNav items={navItems} activeHref={activeHref} />
    </header>
  );
}

export { SiteHeader };
