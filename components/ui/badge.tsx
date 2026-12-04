import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Small uppercase label laid over imagery or next to a title.
 * wine   accent tag on category images ("VOLVÉ A TU AROMA")
 * paper  quiet badge on product photos ("PARA LAMPBUE")
 * ink    inverted, for counts and status
 * outline neutral
 * Mobile floor: nothing renders under 10px.
 */
const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-none border border-transparent font-sans font-medium uppercase whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        wine: "bg-wine px-2 py-1.5 text-tag tracking-label-sm text-white max-sm:text-micro",
        paper: "bg-paper px-2.5 py-1.5 text-micro tracking-label-xs text-ink",
        ink: "bg-ink px-2 py-1 text-micro tracking-label-sm text-white",
        outline: "border-line px-2 py-1 text-micro tracking-label-sm text-ink-muted",
      },
    },
    defaultVariants: {
      variant: "paper",
    },
  }
);

function Badge({
  className,
  variant = "paper",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      { className: cn(badgeVariants({ variant }), className) },
      props
    ),
    render,
    state: { slot: "badge", variant },
  });
}

export { Badge, badgeVariants };
