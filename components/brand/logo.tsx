import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const LOGO_RATIO = 477.64 / 115.24;

type LogoProps = {
  /** Rendered width in px. Header 165, footer 190, mobile 132. */
  width?: number;
  /** Wrap in the ink block used in the header. */
  framed?: boolean;
  href?: string;
  className?: string;
};

/** PERFUMUMBUE wordmark. The SVG is white, so it always sits on ink. */
function Logo({ width = 165, framed = false, href = "/", className }: LogoProps) {
  const image = (
    <Image
      src="/brand/logo.svg"
      alt="PERFUMUMBUE by Marta Harff"
      width={width}
      height={Math.round(width / LOGO_RATIO)}
      priority
      translate="no"
      className="block h-auto"
      style={{ width }}
    />
  );
  const frame = framed ? "block w-fit bg-ink-2 px-4 py-3" : "block w-fit";
  return (
    <Link
      href={href}
      aria-label="PERFUMUMBUE, inicio"
      className={cn(frame, className)}
    >
      {image}
    </Link>
  );
}

export { Logo };
