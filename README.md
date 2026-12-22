# FileSure CIN, LLPIN & FCRN Checker

A fast, browser-only web application to validate and decode Indian **Corporate Identity Numbers (CINs)**, **LLP Identification Numbers (LLPINs)**, and **Foreign Company Registration Numbers (FCRNs)** — built for chartered accountants, lawyers, and business owners as a take-home assignment for **FileSure** (`filesure.in`).

> **Live Demo:** _Add your deployed Vercel URL here after running `vercel --prod` or connecting this repo to Vercel._  
> **AI Chat History (unedited):** [`./ai-chats/`](./ai-chats/)

---

## Features

- **Stationary fixed-background experience** — one root-level fixed purple starry mountain background (`GlobalBackground.tsx`) stays locked in place while translucent glassmorphism panels and crisp light data surfaces glide smoothly over it, using a two-layer mobile-safe blurred extension + vertical edge feather so the full landscape stays visible on narrow screens.
- **Hero quick check + bulk handoff** — validate a single CIN, LLPIN, or FCRN immediately inside the glassmorphism hero bar (with one-click fixes and instant `/fcrn` routing), or paste multiple lines to jump straight into the bulk workspace.
- **Bulk paste + `.txt` / `.csv` upload** — paste hundreds or thousands of identifiers one per line, or drag-and-drop a `.txt` / `.csv` export. Multi-column CSVs automatically detect the CIN/LLPIN/FCRN column by header name or identifier pattern.
- **Zero-instruction decoding** — returns verdict (`Valid`, `Review`, or `Invalid`), entity kind (`Company`, `LLP`, or `Foreign Company (FCRN)`), listing status, state and RoC office, incorporation year, company type, and era-aware NIC industry division.
- **Position-by-position diagnostics** — click any row (or card on mobile) to expand an interactive character ruler showing every MCA segment, exact error explanations, automatic input cleaning notes, and one-click fixes (`AAA1234` → `AAA-1234`, missing leading zero, internal separators, `O`/`0` and `I`/`1` swaps).
- **Dedicated Foreign Company (`/fcrn`) page** — separates recognized FCRN entries (`F04662`, etc.) into a dedicated view with segment anatomy, strict `F00000` check, and MCA Form FC-1 to FC-4 compliance reference.
- **Strict serial, `OPC`, and `NPL` review**:
  - `000000` CIN serial, `0000` LLPIN serial, and `00000` FCRN serial → **Invalid**
  - `OPC` incorporated before 2014 (pre Companies Act 2013) or `L` + `OPC` → **Invalid**
  - `L` + `NPL` (Section 8) or `L` + `PTC` / `FTC` / `GAT` / `ULT` → **Needs review**
  - `NIC 00000` placeholder → **Needs review**
- **Up-to-date 2026 MCA rules**:
  - Supports **February 2026 Maharashtra RoC restructuring codes** (`MR` Mumbai II, `ME` Nagpur, `PN` Pune) under S.O. 4850(E) / S.O. 6112(E)
  - Supports legacy state aliases (`OR` → `OD`, `TG` → `TS`, `UR`/`UA` → `UT`, `CG` → `CT`)
  - Warns on common fake codes (for example `NO` for Noida — Noida uses `UP`)
  - Era-aware **NIC 2004 vs. NIC 2008** industry decoding (e.g., `72` = IT in NIC 2004 vs. Scientific R&D in NIC 2008; `62` = IT in NIC 2008)
  - Allows uppercase `I` and `O` in LLPINs (real active MCA records include `AAI-2736` and `AAO-4093`)
- **Scale & privacy** — parses 10,000 lines in ~115 ms locally in the browser with pagination (`100 rows/page`), live filters, search, CSV export (formula-injection safe), JSON export, and clipboard copy helpers. Pasted lists never leave the user's device.

---

## Architecture

```text
src/
  data/
    stateCodes.ts       # All 28 states, 8 UTs, 2026 RoC splits (MR/ME/PN/TZ), legacy aliases
    companyTypes.ts     # PTC, PLC, OPC, GOI, SGC, NPL, FTC, FLC, GAP, GAT, ULL, ULT, ULC
    nicDivisions.ts     # Complete 2-digit NIC 2004 & NIC 2008 division maps + era logic
    sampleBatches.ts    # Curated real verified batches & tricky edge cases
  lib/
    normalize.ts        # Invisible chars, whitespace, trailing commas, quotes, casing
    parseCin.ts         # Full multi-error 21-character CIN validator & decoder
    parseLlpin.ts       # Domestic 8-char LLPIN validator (AAA-1234, incl. I and O)
    parseFcrn.ts        # Foreign Company Registration Number validator (F04662)
    parseIdentifier.ts  # Router + PAN / GSTIN / DIN recognition hints
    parseBatch.ts       # Line splitting, blank-line skipping, duplicate detection, KPIs
    importFile.ts       # Local .txt / .csv upload & smart column detection
    export.ts           # Formula-safe CSV export & JSON download
    __tests__/          # Vitest unit & 10,000-line performance tests (23 tests)
  components/
    GlobalBackground.tsx# Single root-level stationary fixed background (resolution-independent)
    GlassFilterDefs.tsx # Global SVG refraction filter for crystal glass buttons
    GlassButton.tsx     # Reusable liquid/crystal glass button component (purple/brand/light/dark)
    MarbleBackdrop.tsx  # Subtle hero radial scrim + verified MCA technical annotations
    HeroSearchPanel.tsx # Live glassmorphism quick-check bar + multi-line bulk handoff
    HeroSection.tsx     # Transparent hero wrapper over the fixed background
    TaglineReveal.tsx   # Scroll-activated precision & privacy statement
    Header.tsx          # Floating dark-purple glass pill nav + frosted mobile drawer
    InputPanel.tsx      # Paste box, drag-and-drop .txt/.csv upload, sample packs
    SummaryStrip.tsx    # Interactive KPI cards + FCRN page callout
    ResultsToolbar.tsx  # Filter pills, search, CSV/JSON/copy controls
    ResultsTable.tsx    # Desktop table, 390px mobile cards, pagination (100/page)
    AnatomyRuler.tsx    # Expandable color-coded character ruler & one-click fix
    EmptyState.tsx      # Composed 3-step getting-started state with example CIN breakdown
    ReferenceSection.tsx# Searchable state/RoC, company type, and NIC shift tables
    FcrnPage.tsx        # Dedicated /fcrn route sharing the stationary fixed background
    Footer.tsx          # Translucent dark-purple glass footer over the fixed background
CLAUDE.md               # Design system rules for Figma MCP integration
samples/                # Demo .csv and .txt upload fixtures
ai-chats/               # Unedited exported AI conversation transcripts
```

---

## Local Development

```bash
npm install
npm run dev        # Start local dev server
npm run test:run   # Run Vitest suite (23 tests)
npm run build      # Type-check (tsc -b) and build production bundle to dist/
```

---

## Deploying to Vercel

`vercel.json` is preconfigured with SPA rewrites so direct visits and refreshes on `/fcrn` resolve cleanly:

```bash
npx vercel --prod
```

Or connect the public GitHub repository directly in the Vercel dashboard (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).

---

## Disclaimer

Format validation runs entirely client-side and verifies official MCA structural rules and encoded fields — it does **not** query live MCA master data or strike-off status. Always confirm active compliance on `mca.gov.in` or `filesure.in`.
