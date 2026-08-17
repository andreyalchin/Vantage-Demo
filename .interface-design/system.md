# Vantage Intelligence Center — Design System

## Intent

**Who:** A talent manager or creator checking what happened to their identity this
week, deciding case-by-case: ignore, escalate, or monetize. Not a security
engineer at midnight — someone managing a career/brand, between other things.

**What they do:** Triage. Evaluate risk, then decide — takedown, licensing
conversation, contact the creator, or ignore.

**Feel:** A forensic case-review tool crossed with a financial portfolio — calm,
evidentiary authority, not an alarm panel. Confidence comes from precision
(docket numbers, similarity percentages, timelines), not urgency-red everywhere.

## Domain & Signature

**Domain:** evidence/dossier, chain of custody, forensic match confidence,
licensing & royalty, talent rights, provenance, case docket, takedown notice.

**Signature:** every case gets a docket-style ID (`TR-2026-0847`). Match/evidence
data renders through a recurring radial "scan" motif (`EvidenceRing`,
`src/components/shared/evidence-ring.tsx`) — a ring with faint quadrant ticks —
instead of generic progress bars. It appears in: activity feed rows, the
dashboard risk-distribution donut, threat feed table cells (risk score +
detection confidence), the threat detail risk gauge, and the evidence breakdown
list. Any new "confidence" or "match %" data should use this ring, not a bar.

## Palette (ink / parchment / amber)

Defined as CSS custom properties in `src/app/globals.css`, exposed to Tailwind
via `@theme inline`. Light mode is primary; dark mode is fully defined too.

- **Surfaces:** `--canvas` (page bg, warm parchment) → `--surface-raised`
  (cards, barely lighter) → `--surface-overlay` (popovers/dropdowns, one step
  up) → `--surface-inset` (form controls, darker than surroundings). Sidebar
  uses `--canvas` (same as page), separated only by a border — never a
  different color.
- **Text hierarchy (4 levels):** `--ink` (primary) → `--ink-secondary` →
  `--ink-tertiary` → `--ink-muted` (disabled/placeholder). Use all four；
  two-level hierarchy is a smell.
- **Borders (progression, not binary):** `--border-subtle` (6% opacity) →
  `--border` (11%) → `--border-strong` (20%) → `--border-focus` (brand, 55%,
  focus rings only). Always low-opacity ink over the surface, never solid hex.
- **Brand (indigo):** `--brand` / `--brand-foreground` — reserved for primary
  actions, links, active nav state. One accent, used with intention.
- **Evidence (amber):** `--evidence` / `--evidence-subtle` — the forensic
  accent. Used for medium-risk semantics, "in review" states, and anywhere a
  match/confidence value is shown. Do not use amber decoratively.
- **Risk semantics:** `--risk-high` (red, earned only by confirmed high-risk
  items — never decorative), `--risk-medium` (= evidence amber),
  `--risk-low` (muted sage/teal).
- **Verified (teal):** `--verified` / `--verified-subtle` — confirmed identity,
  active licensing, positive/resolved outcomes, monetization framing.
- Chart colors reuse these same tokens (`--chart-1..5` = brand, evidence,
  verified, risk-high, ink-tertiary) — never a rainbow palette.

## Depth

**Borders-only**, no shadows — clean and technical, fits a dense forensic tool.
Elevation is communicated by the surface-token progression above plus border
weight, not by shadow depth. Don't mix in shadows later.

## Typography

Three-typeface system, each with a reason:
- **Newsreader** (`--font-serif` / `font-serif`) — headlines, page titles,
  large metric numbers, docket-style card titles. Signals "official
  document/legal authority."
- **Geist Sans** (default `font-sans`) — UI chrome, body text, labels.
- **Geist Mono** (`font-mono`) — case IDs, percentages, scores, any tabular
  data. Pair with the `.font-tabular` utility (`font-variant-numeric:
  tabular-nums`) for aligned columns.

## Spacing & Radius

- Base radius `--radius: 0.5rem`, scaled via `--radius-sm/md/lg/xl/2xl`.
  Small-but-not-sharp — technical without being brutalist.
- Card padding: `p-5` standard, `p-6` for hero/focal cards (e.g. risk score
  gauge). Section gaps: `gap-6` between panels, `gap-4` within a metric row.

## Key Component Patterns

Reuse these rather than re-inventing — each is used 2+ times or is a core
building block:

- **`EvidenceRing`** (`components/shared/evidence-ring.tsx`) — the signature
  radial confidence ring. Props: `value` (0-100), `size`, `strokeWidth`,
  `tone` (`risk-high` | `risk-medium` | `risk-low` | `evidence` | `verified`),
  `showLabel`.
- **`RiskBadge`** / **`StatusBadge`** (`components/shared/`) — pill badges,
  tone comes from a lookup table (`riskStyles`, `statusTone` in
  `lib/labels.ts`), never inline color logic.
- **`Panel`** (`components/dashboard/panel.tsx`) — generic bordered card with
  serif title + tertiary description + optional action slot. Used for every
  dashboard/landing card section.
- **`MetricCard`** — left-edge 3px accent border colored by semantic tone
  (`brand`/`risk`/`verified`/`evidence`), serif number + mono delta pill, not
  the generic icon-left-number-big pattern.
- **Left-border-tick** — recurring structural signature: sidebar active nav
  item and metric card accents both use a colored left border rather than a
  filled background. Reuse this device for any new "this thing is
  highlighted/active" state before reaching for a background fill.
- **Confirm dialogs on consequential actions** — every primary action
  (takedown, licensing offer, bulk dismiss) opens a shadcn `Dialog` explaining
  what will actually happen before confirming. This is a deliberate
  trust/explainability pattern — don't ship a silent destructive/outbound
  action.
- **Policy-aware reasoning** — `lib/policy.ts` links a `Threat` to a
  `PermissionSetting` via `policyCategoryId`; rendered as a tone-colored
  banner (`components/threats/policy-note.tsx`) explaining that a
  recommendation came from the user's own preference, not a fixed rule.

## Layout

- App shell = docket-rail sidebar (`w-64`, same bg as canvas) + topbar
  (`h-16`, page title in serif + description) + scrollable main. Route group
  `(app)` in `src/app/(app)/` applies this shell; the landing page at `/`
  deliberately has no sidebar.
- A persistent footer sits below the shell/landing content at the body level
  (`src/app/layout.tsx`), not inside individual pages.
- Dashboard/detail grids favor asymmetric layouts (e.g. 2-col chart + 1-col
  donut) over uniform grids — avoid making every section the same size.

## Explainability convention

Any risk/confidence/recommendation shown to the user should be paired with
either a tooltip (`Tooltip`/`TooltipContent`) explaining what it measures, or
inline reasoning (`ReasonsList`, `PolicyNote`). Never show a bare score without
a "why" nearby — this is core to the product's trust positioning.
