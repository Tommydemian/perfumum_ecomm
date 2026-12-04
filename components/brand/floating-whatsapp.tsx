import * as React from "react";
import { WHATSAPP_URL } from "@/lib/catalog";
import { cn } from "@/lib/utils";

type FloatingWhatsAppProps = {
  label?: string;
  href?: string;
  className?: string;
};

/** The one floating element, and the one shadow, in the system. */
function FloatingWhatsApp({
  label = "¿Te ayudamos a elegir?",
  href = WHATSAPP_URL,
  className,
}: FloatingWhatsAppProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      data-slot="floating-whatsapp"
      className={cn(
        "fixed right-3 bottom-3 z-10 inline-flex items-center gap-1.5 rounded-pill border border-line-strong bg-paper px-4 py-3 text-meta text-ink shadow-float transition-colors hover:border-ink sm:right-5 sm:bottom-5 sm:px-5 sm:py-3.5 sm:text-ui",
        "[padding-bottom:calc(0.75rem+env(safe-area-inset-bottom))] sm:[padding-bottom:calc(0.875rem+env(safe-area-inset-bottom))]",
        className
      )}
    >
      {label} <span aria-hidden="true">↗</span>
      <span className="sr-only">(abre WhatsApp en una pestaña nueva)</span>
    </a>
  );
}

export { FloatingWhatsApp };
