import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Brand button. Square corners, 1px border, 12px sans label.
 * primary   ink fill, hover turns wine (the only place wine is a surface)
 * outline   transparent, ink border, hover tints surface-3
 * ghost     no border, hover tints surface-3
 * link      underlined inline action (quick links, "Quitar")
 * text-link 1px bottom rule, used as a section action ("Ver todos →")
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-4 rounded-none border text-ui whitespace-nowrap select-none transition-colors duration-150 outline-none focus-visible:outline-3 focus-visible:outline-focus focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-40 aria-busy:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        primary: "border-ink bg-ink text-white hover:border-wine hover:bg-wine",
        outline: "border-ink bg-transparent text-ink hover:bg-surface-3",
        ghost: "border-transparent bg-transparent text-ink hover:bg-surface-3",
        link: "h-auto min-h-0 gap-1 border-0 px-0 py-0 underline underline-offset-3 hover:text-wine",
        "text-link":
          "h-auto min-h-0 gap-1 rounded-none border-0 border-b border-current px-0 pt-0 pb-1 hover:border-wine hover:text-wine",
      },
      size: {
        default: "min-h-control px-5 py-3.5",
        sm: "min-h-control-sm px-3 py-3 text-micro",
        icon: "size-control p-0",
        none: "",
      },
      typeface: {
        sans: "font-sans",
        serif: "font-serif text-h4",
      },
    },
    compoundVariants: [
      { variant: ["link", "text-link"], size: "default", className: "min-h-0 px-0 py-0" },
      { variant: ["link", "text-link"], size: "sm", className: "min-h-0 px-0 py-0" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "default",
      typeface: "sans",
    },
  }
);

function Button({
  className,
  variant = "primary",
  size = "default",
  typeface = "sans",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, typeface, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
