import * as React from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

type FooterLink = { label: string; href: string; external?: boolean };

type SiteFooterProps = {
  tagline: string;
  links: FooterLink[];
  smallPrint?: string;
  className?: string;
};

/** Ink footer: logo, one-line tagline, link row, small print. */
function SiteFooter({ tagline, links, smallPrint, className }: SiteFooterProps) {
  return (
    <footer
      data-slot="site-footer"
      className={cn("bg-ink px-5 pt-8 pb-20 text-on-ink sm:px-[5%] sm:py-11", className)}
    >
      <Logo width={190} />
      <p className="m-0 mt-5 text-ui">{tagline}</p>
      <ul className="m-0 my-5 flex list-none flex-wrap gap-4 p-0 text-meta sm:gap-6 sm:text-ui">
        {links.map((link) => (
          <li key={link.href}>
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener"
                className="hover:text-white hover:underline"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <Link href={link.href} className="hover:text-white hover:underline">
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
      {smallPrint ? (
        <small className="block text-micro text-on-ink-muted">{smallPrint}</small>
      ) : null}
    </footer>
  );
}

export { SiteFooter };
