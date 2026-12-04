import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Serif heading. The visual level is decoupled from the HTML tag so the
 * document outline stays hierarchical while the size follows the layout.
 */
const headingVariants = cva("m-0 font-serif font-normal text-balance text-ink", {
  variants: {
    level: {
      display: "text-display",
      h1: "text-h1",
      h2: "text-h2 max-sm:text-h2-sm",
      "h2-sm": "text-h2-sm",
      h3: "text-h3",
      h4: "text-h4",
    },
  },
  defaultVariants: {
    level: "h2",
  },
});

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "p" | "span";

type HeadingProps = React.ComponentPropsWithoutRef<"h2"> &
  VariantProps<typeof headingVariants> & {
    as?: HeadingTag;
  };

function Heading({ as, level = "h2", className, ...props }: HeadingProps) {
  const tag: HeadingTag = as ?? defaultTagFor(level);
  return React.createElement(tag, {
    "data-slot": "heading",
    className: cn(headingVariants({ level }), className),
    ...props,
  });
}

function defaultTagFor(level: HeadingProps["level"]): HeadingTag {
  switch (level) {
    case "display":
    case "h1":
      return "h1";
    case "h3":
      return "h3";
    case "h4":
      return "h4";
    default:
      return "h2";
  }
}

export { Heading, headingVariants };
