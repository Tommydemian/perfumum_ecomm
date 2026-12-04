import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/brand/eyebrow";
import { Heading } from "@/components/brand/heading";
import { cn } from "@/lib/utils";

type HeroAction = { label: string; href: string; variant?: "primary" | "outline" };
type QuickLink = { label: string; href: string };

type HeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  copy: React.ReactNode;
  actions: HeroAction[];
  quickLinksLabel?: string;
  quickLinks?: QuickLink[];
  image: { src: string; alt: string };
  caption?: { label: string; action: string; href: string };
  className?: string;
};

/**
 * Opening block: tinted copy column on the left, full-bleed photo on the
 * right with a translucent caption. Stacks on mobile, photo second.
 */
function Hero({
  eyebrow,
  title,
  copy,
  actions,
  quickLinksLabel = "¿Ya sabés qué buscás?",
  quickLinks,
  image,
  caption,
  className,
}: HeroProps) {
  return (
    <section
      data-slot="hero"
      className={cn("mx-auto grid max-w-page grid-cols-1 lg:grid-cols-2", className)}
    >
      <div className="bg-surface-1 px-6 pt-9 pb-7 sm:px-[8%] sm:py-10 lg:px-[9%] lg:pt-8 lg:pb-6">
        <Eyebrow className="mb-3.5 max-sm:text-[0.5rem] max-sm:tracking-[0.17em]">
          {eyebrow}
        </Eyebrow>
        <Heading as="h1" level="display" className="mb-4 lg:text-h1">
          {title}
        </Heading>
        <p className="m-0 max-w-prose text-body-sm text-ink-soft lg:text-body-lg lg:leading-normal">
          {copy}
        </p>
        <div className="mt-5 flex flex-row gap-2 sm:gap-2.5 lg:mt-5">
          {actions.map((action) => (
            <Button
              key={action.href}
              variant={action.variant ?? "primary"}
              className="max-sm:min-h-control-sm max-sm:gap-2 max-sm:px-3 max-sm:text-micro"
              render={<Link href={action.href} />}
            >
              {action.label}
              {action.variant !== "outline" ? <span aria-hidden="true">→</span> : null}
            </Button>
          ))}
        </div>
        {quickLinks && quickLinks.length > 0 ? (
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-micro text-ink-soft">
            <span>{quickLinksLabel}</span>
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="underline underline-offset-3 hover:text-wine"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        ) : null}
      </div>

      <div className="relative min-h-60 bg-surface-deep max-lg:max-h-[17rem] lg:min-h-[25.3125rem]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-[center_55%]"
        />
        {caption ? (
          <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 bg-paper/95 px-3 py-3 sm:right-6 sm:bottom-6 sm:left-6 sm:px-5 sm:py-4">
            <span className="min-w-0 text-micro tracking-label-sm text-ink uppercase max-sm:hidden">
              {caption.label}
            </span>
            <Link
              href={caption.href}
              className="shrink-0 font-serif text-[1rem] whitespace-nowrap text-ink hover:text-wine sm:text-h4"
            >
              {caption.action} <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export { Hero };
