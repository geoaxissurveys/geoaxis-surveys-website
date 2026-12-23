# GeoAxis Surveys — Design System Specification (Earth Tech Survey Reference)

## Overview

**Brand:** GeoAxis Surveys (`geoaxissurveys.in`)  
**Design Reference:** Earth Tech Survey  
**Surface type:** Corporate marketing & technical services website  
**Audience:** Architects, civil engineers, developers, contractors, infrastructure planners, and landowners  
**Brand character:** High-trust, conversion-focused corporate surveying presence built on white and light-grey surfaces, navy blue authority, orange primary action highlights, and editorial serif + clean sans typography.

### Design Principles

- Consistency over novelty — reuse existing patterns before inventing new ones.
- Token-driven — every visual decision references a token, not a magic number.
- Accessible by default — WCAG 2.2 AA compliance is a baseline, not a feature.

## Colors

| Token | Value | Role |
|-------|-------|------|
| `--bg-alt` | `#F4F7FB` | Alternate section & subtle card background |
| `--bg` | `#FFFFFF` | Primary canvas & elevated card background |
| `--primary` | `#0A2540` | Primary brand navy, headings, dark band backgrounds |
| `--primary-light` | `#134074` | Secondary navy, links, subtle hover fills |
| `--text-muted` | `#5C6370` | Secondary body copy, labels, metadata |
| `--accent` | `#E85D04` | Primary action button fill & focused highlights |
| `--accent-hover` | `#DC2F02` | Hover state for accent controls & high-contrast accent text |
| `--border` | `#E2E8F0` | Hairline borders and section dividers |
| `--color-6` | `#F4A261` | Warm highlight accent on navy surfaces |
| `--color-7` | `#25D366` | WhatsApp enquiry integration accent |

## Typography

**Font stack:** `Playfair Display`, `Inter`, `Times New Roman`

| Level | Token | Size | Usage |
|-------|-------|------|-------|
| `text-xs` | `--text-xs` | `11px` | Captions, metadata |
| `text-sm` | `--text-sm` | `13px` | Labels, secondary text |
| `text-base` | `--text-base` | `14px` | Body text (default) |
| `text-lg` | `--text-lg` | `16px` | Subheadings, lead body emphasis |
| `text-xl` | `--text-xl` | `18px` | Card & subsection headings |
| `text-2xl` | `--text-2xl` | `20px` | Component headings |
| `text-3xl` | `--text-3xl` | `22px` | Feature headings |
| `text-4xl` | `--text-4xl` | `40px` | Section headings |
| `text-9` | `--text-9` | `48px` | Hero display headlines |

**Weight scale:** `400` · `500` · `600` · `700`

## Spacing

**Base unit:** `4px`

`space-1: 4px` · `space-2: 6px` · `space-3: 8px` · `space-4: 10px` · `space-5: 12px` · `space-6: 14px` · `space-7: 16px` · `space-8: 20px` · `space-9: 28px` · `space-10: 32px` · `space-11: 48px` · `space-12: 64px` · `space-13: 80px` · `space-14: 160px` · `space-15: 370px`

## Shapes

**Border radius:** `radius-sm: 8px` · `radius-md: 12px` · `radius-full: 50%`

## Elevation

- **shadow-sm:** `0px 2px 16px 0px rgba(10, 37, 64, 0.06)`
- **shadow-md:** `0px 4px 20px 0px rgba(10, 37, 64, 0.25)`
- **shadow-lg:** `0px 12px 40px 0px rgba(10, 37, 64, 0.12)`
- **shadow-xl:** `0px 12px 40px 0px rgba(10, 37, 64, 0.25)`

## Motion

- **color transition:** `color 0.2s ease`
- **interactive transition:** `transform 0.2s ease, box-shadow 0.2s ease`
- **base duration:** `0.25s`
- Respects `prefers-reduced-motion: reduce`.

## Do's and Don'ts

### Do

- Reference CSS design tokens by name (`var(--primary)`, `var(--accent)`, `var(--space-8)`).
- Define all interactive states: default, hover, focus-visible, active, disabled.
- Use the spacing scale for all padding, margin, and gap values.
- Write content in sentence case. Reserve ALL CAPS for acronyms only (RL, BM, CAD, DWG, GPS, ISO).
- Test every component at mobile (375px) and desktop (1440px) breakpoints.

### Don't

- Do not introduce colors outside the extracted palette.
- Do not mix border-radius values outside `8px`, `12px`, `50%`.
- Do not use full-uppercase text for body or paragraph content.
- Do not nest interactive elements (e.g., buttons inside links).
- Do not fabricate project photographs, reviews, company statistics, or instrument specifications.

## 2026-12 Redesign — "Hark cards" light theme + portfolio motion

- Canvas `#F6F5F2` (warm light grey), alt sections `#EFEDE8`, cards `#FFFFFF`, ink `#14202B`, body `#4B5663`, muted `#6B7480`, hairline `#E7E3DC`.
- Brand orange `#E85D04` stays the single accent (buttons, dots, icon badges); small orange text uses `#C2470A` for AA contrast on light.
- Cards: 22–24px radius, 1px hairline border, soft diffuse shadow (`.hk-card`), photo on top, hover lift + slow image zoom.
- Motion (framer-motion + lenis): word-by-word headline reveals (`RevealWords`), parallax photo cards (`ParallaxImage`), count-up stats (`CountUp`), staggered scroll reveals, services marquee, route fade/slide transitions. All respect `prefers-reduced-motion`.
- Footer is an inset dark ink (`#14202B`) rounded panel.
