import * as React from "react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/brand/eyebrow";
import { Heading } from "@/components/brand/heading";
import { cn } from "@/lib/utils";

type DestinationLink = { label: string; href: string };

type DestinationCardProps = {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  links: DestinationLink[];
  className?: string;
};

/**
 * Two-column card used when a category still points to an external
 * destination. Tinted block, short copy, one or two outline links.
 */
function DestinationCard({ eyebrow, title, children, links, className }: DestinationCardProps) {
  return (
    <article
      data-slot="destination-card"
      className={cn("bg-surface-2 p-6 sm:col-span-2 sm:p-9", className)}
    >
      <Eyebrow className="mb-3">{eyebrow}</Eyebrow>
      <Heading as="h3" level="h2-sm" className="mb-3">
        {title}
      </Heading>
      <div className="max-w-prose text-body-sm text-ink-soft [&>p]:m-0">{children}</div>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {links.map((link) => (
          <Button
            key={link.href}
            variant="outline"
            render={<a href={link.href} target="_blank" rel="noopener" />}
          >
            {link.label}
            <span aria-hidden="true">↗</span>
          </Button>
        ))}
      </div>
    </article>
  );
}

export { DestinationCard };
