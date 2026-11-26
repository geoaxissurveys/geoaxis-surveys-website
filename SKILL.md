---
name: design-system-geoaxis-surveys
description: >
  Apply the Earth Tech Survey corporate design system tokens and engineering
  standards when building or updating the GeoAxis Surveys website.
---

# GeoAxis Surveys — Design System Skill

## When to Use

- Building new UI components for GeoAxis Surveys.
- Reviewing or updating existing component styles.
- Choosing colors, typography, spacing, radius, and elevation tokens for marketing pages.
- Auditing WCAG 2.2 AA accessibility and responsive layouts.

## Tokens

### Colors

| Token | Value | Role |
|-------|-------|------|
| `--bg-alt` | `#F4F7FB` | Alternate surface background |
| `--bg` | `#FFFFFF` | Primary surface background |
| `--primary` | `#0A2540` | Navy primary identity & primary text |
| `--primary-light` | `#134074` | Secondary navy & link hover |
| `--text-muted` | `#5C6370` | Secondary body & label text |
| `--accent` | `#E85D04` | Orange primary CTA fill |
| `--accent-hover` | `#DC2F02` | Orange hover & accessible small text |
| `--border` | `#E2E8F0` | Structural borders & dividers |
| `--color-6` | `#F4A261` | Warm highlight accent on dark navy |
| `--color-7` | `#25D366` | WhatsApp integration accent |

### Typography

**Font stack:** `Playfair Display`, `Inter`, `Times New Roman`

- `--text-xs`: `11px`
- `--text-sm`: `13px`
- `--text-base`: `14px`
- `--text-lg`: `16px`
- `--text-xl`: `18px`
- `--text-2xl`: `20px`
- `--text-3xl`: `22px`
- `--text-4xl`: `40px`
- `--text-9`: `48px`

**Weights:** `400`, `500`, `600`, `700`

### Spacing (4px base grid)

`space-1: 4px`, `space-2: 6px`, `space-3: 8px`, `space-4: 10px`, `space-5: 12px`, `space-6: 14px`, `space-7: 16px`, `space-8: 20px`, `space-9: 28px`, `space-10: 32px`, `space-11: 48px`, `space-12: 64px`, `space-13: 80px`, `space-14: 160px`, `space-15: 370px`

### Shapes & Elevation

- **Border radius:** `radius-sm: 8px`, `radius-md: 12px`, `radius-full: 50%`
- **Shadows:** `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl` using `rgba(10, 37, 64, ...)`

## Constraints

### Always

- Reference tokens from `src/index.css` rather than introducing ad-hoc palette values.
- Define hover, focus-visible, active, and disabled states for every interactive control.
- Maintain WCAG 2.2 AA contrast ratios and keyboard navigability.
- Keep all business claims, equipment descriptions, project scopes, and client feedback factual and transparent.

### Never

- Never introduce colors outside the 10-token palette.
- Never nest interactive elements.
- Never fabricate project photographs, customer reviews, company statistics, or unverified equipment specifications.
