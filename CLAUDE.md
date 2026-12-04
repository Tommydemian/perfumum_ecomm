# perfumum-ecomm

E-commerce for PERFUMUMBUE (perfumery, Buenos Aires). Next.js 16 App Router, React 19, Tailwind v4, shadcn (base-nova style on `@base-ui/react`), pnpm.

## Conventions

- All code, component names, tokens and comments in English. UI copy in Spanish (es-AR, voseo).
- Package manager: `pnpm`. Never npm or yarn.
- Design system is the contract. Read `design/design-system.md` before touching UI. Tokens live only in `app/globals.css` (`@theme`); never hardcode a color, font size or radius in a component.
- `components/ui/*` are shadcn primitives re-skinned on the tokens. `components/brand/*` are store-specific components. Compose from these; add a new one only if neither fits.
- Class merging goes through `cn` from `@/lib/utils`, which is configured to know the custom `text-*`, `tracking-*`, `shadow-float` and `rounded-pill` tokens. Importing `cn` from the `cn` package directly will silently drop those classes.
- Square corners everywhere except `rounded-pill`. One accent color (`wine`). One shadow (`shadow-float`). No text under 10px on mobile.
- Numbers and dates go through `lib/format.ts` (`Intl`), never hand-formatted.
- Follow `vercel-react-best-practices` and `web-design-guidelines` skills when writing UI.

## Commands

```
pnpm dev                      # dev server
pnpm build && pnpm start      # production check
pnpm exec tsc --noEmit        # typecheck
pnpm exec eslint .            # lint
node scripts/screenshot.mjs /design-system ./.screens http://localhost:3000   # tiled screenshots, desktop + mobile
```

## Routes

- `/design-system` living reference of tokens and components. `/` redirects there until the storefront exists.
- Store routes referenced by components but not yet built: `/catalogo`, `/categoria/[slug]`, `/producto/[id]`, `/buscar`, `/bolsa`.

## Next.js 16 notes

`cacheComponents` and `partialPrefetching` are on. Read `node_modules/next/dist/docs/` before using an API you remember from older versions. `LayoutProps`/`PageProps` globals only exist after a build; type root layout props explicitly.
