import * as React from "react";
import { SearchIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type SearchFieldProps = Omit<React.ComponentProps<"input">, "type"> & {
  /** Label for assistive tech; visually the field is the underline. */
  label?: string;
  submitLabel?: string;
  action?: string;
  formClassName?: string;
};

/**
 * Header search. On desktop it is only an underline; on mobile it becomes a
 * boxed field on surface-1 so it reads as tappable.
 */
function SearchField({
  label = "Buscar productos",
  submitLabel = "Buscar",
  action = "/buscar",
  placeholder = "Buscá un producto o aroma: bidón, Gardenia…",
  className,
  formClassName,
  ...props
}: SearchFieldProps) {
  return (
    <form
      role="search"
      action={action}
      data-slot="search-field"
      className={cn(
        "flex w-full max-w-search items-center gap-3 border-b border-line-strong py-2 focus-within:border-ink max-sm:border max-sm:border-line max-sm:bg-surface-1 max-sm:px-3",
        formClassName
      )}
    >
      <SearchIcon aria-hidden="true" className="size-5 shrink-0 text-ink" strokeWidth={1.5} />
      <input
        type="search"
        name="q"
        aria-label={label}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="search"
        className={cn(
          "min-w-0 flex-1 border-0 bg-transparent p-0 text-body-sm text-ink outline-none placeholder:text-ink-muted focus-visible:outline-none",
          className
        )}
        {...props}
      />
      <button
        type="submit"
        className="shrink-0 cursor-pointer text-ui whitespace-nowrap text-ink hover:text-wine"
      >
        {submitLabel} <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}

export { SearchField };
