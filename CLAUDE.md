# Design System Rules — FileSure CIN, LLPIN & FCRN Checker

Authoritative codebase rules for Figma MCP integration and future UI work.

## 1. Token Definitions
- Defined in `:root` inside `src/index.css` as CSS Custom Properties (`--purple-*`, `--lavender-*`, `--glass-*`, `--rust-*`, `--success*`, `--error*`, `--text-*`, `--font-*`, `--ease-weighted`).
- Consumed via Tailwind CSS v4 arbitrary values (`bg-[var(--surface-0)]`, `border-[var(--border)]`) and semantic helper classes (`.glass-nav`, `.glass-panel`, `.glass-pill`, `.glass-footer`, `.glass-button`).
- Typography uses `Geist Variable` and `Geist Mono Variable` (`.font-mono-code`, `tabular-nums`) with named classes `.heading-1` through `.caption-5` mapped to Tailwind default scale steps. No italics, no weight 900.

## 2. Component Library
- Located in `src/components/` — flat, strictly typed React 19 components with zero external UI kit bloat.
- Shared primitives: `GlassFilterDefs.tsx`, `GlassButton.tsx` (`purple` | `brand` | `light` | `dark`), `MarbleBackdrop.tsx`, `StatusBadge` (exported from `ResultsTable.tsx`).

## 3. Frameworks & Libraries
- React `^19.0.0`, TypeScript `~5.7.2` (`strict`, `noUncheckedIndexedAccess`), Vite `^6.2.0`, Tailwind CSS `^4.1.0` (`@tailwindcss/vite`), Vitest `^3.0.7`, `@phosphor-icons/react` `^2.1.7`, `@fontsource-variable/geist` & `@fontsource-variable/geist-mono`.
- Routing via History API (`/` and `/fcrn`) with `vercel.json` SPA rewrites.

## 4. Asset Management
- Global stationary background lives in `src/components/GlobalBackground.tsx` using a centralized `GLOBAL_BACKGROUND_SRC = '/images/footer-landscape.webp'` constant rendered once outside all scrollable sections and routes (`fixed inset-0 z-0`, zero scroll transforms/parallax, two-layer mobile-safe blurred extension + primary artwork).
- Static assets live in `public/images/footer-landscape.webp` and `public/favicon.svg`, referenced root-relatively (`/images/*`). Replacing `public/images/footer-landscape.webp` with a higher-resolution version requires zero component code changes.
- Fonts are self-hosted via `@fontsource-variable/*`.

## 5. Icon System
- Use `@phosphor-icons/react` exclusively (never Material Icons / Material Symbols). Inline geometric SVG logo mark adapts between `#FFFFFF` (on dark glass/footer) and `#7441A0`/`#A860B9` (on light surfaces).

## 6. Styling Approach
- Tailwind CSS v4 utilities + global semantic classes in `src/index.css`.
- 3-tier glassmorphism: dark frosted glass on marble/footer, translucent purple hero validation panel, and crisp opaque `#FFFFFF` / `#F9F7FC` surfaces for bulk data tables, `AnatomyRuler`, and MCA code tables.
- Always include `-webkit-backdrop-filter` and honor `@media (prefers-reduced-motion: reduce)`.
- Mobile-first responsive breakpoints (`360/390/430/768/1024/1440px`); data tables become stacked `<article>` cards below `768px`.

## 7. Project Structure
- `src/data/` — pure authoritative MCA dictionaries (`stateCodes`, `companyTypes`, `nicDivisions`, `sampleBatches`).
- `src/lib/` — pure TypeScript parser, normalizer, `.txt`/`.csv` import, formula-safe export, and Vitest tests. Never import React inside `src/data/` or `src/lib/`.
- `src/components/` — UI components; preserve all existing validation logic when restyling.
