# GeoAxis Surveys — Corporate Website (`geoaxissurveys.in`)

Production-ready, multi-page corporate website for **GeoAxis Surveys** (Land Surveying & Geodetic Engineering), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router, and Lucide React.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4
- **Routing:** React Router (`react-router-dom`)
- **Animation:** Framer Motion (`framer-motion`, respecting `prefers-reduced-motion`)
- **Icons:** Lucide React (`lucide-react`)
- **Backend Contact API:** Express (`server.ts` serving `/api/contact` and Vite middleware / production `dist`)

## Pages Included

1. **Home (`/`)** — Hero section, company introduction, all 6 surveying services, Leica TS03 R500 showcase, featured project scopes, Why GeoAxis, survey deliverables, interactive surveying calculator, verified client feedback policy, and quotation form.
2. **About (`/about`)** — Practice overview, client sectors served, 4-stage field-to-CAD quality workflow, and corporate profile details.
3. **Services (`/services`)** — Detailed scope, methodology, and standard deliverables for Topographical, Total Station, Boundary, Contour, Layout & Building Marking, and As-Built Surveys, plus the interactive calculator.
4. **Projects (`/projects`)** — Filterable project scope gallery illustrated with technical CAD blueprint schematics and transparent photo-publication policy.
5. **Equipment (`/equipment`)** — Leica TS03 R500 spotlight, field setup diagram, non-fabricated manufacturer specification reference table, and field verification protocol.
6. **Contact (`/contact`)** — Validated quotation request form (`/api/contact`), direct phone/email contact details, and pre-filled WhatsApp enquiry integration.

## Special Features

- **Interactive Surveying Calculator:**
  - Distance conversion (meters, feet, kilometers, miles, yards, Gunter's chains, links)
  - Land area conversion (sq.m, sq.ft, acres, hectares, gunta, cents)
  - Elevation & Reduced Level (RL) calculator using the Height of Instrument (HI) method, plus BM/BS/FS/RL reference documentation
  - Slope distance reduction to horizontal distance and vertical elevation difference
- **WhatsApp Enquiry Integration:** Floating quick-enquiry button and service-aware pre-filled WhatsApp links across pages.
- **Design Token System:** Exact Earth Tech Survey corporate palette (`#FFFFFF`, `#F4F7FB`, `#0A2540`, `#134074`, `#5C6370`, `#E85D04`, `#DC2F02`, `#E2E8F0`, `#F4A261`, `#25D366`), Playfair Display + Inter typography, 4px spacing scale, and `8px`/`12px`/`50%` radii documented in `DESIGN.md` and `SKILL.md`.

## Local Development & Build

```bash
# Install dependencies
npm install

# Run full-stack development server (Express + Vite on port 3000)
npm run dev

# Type-check codebase
npm run lint

# Build production client bundle and server bundle
npm run build

# Start production server
npm start
```

## Updating Placeholders Before Production Launch

Update placeholder business information in `src/data/siteData.ts`:
- `officeAddressPlaceholder`: Registered office street address and PIN
- `serviceRegionPlaceholder`: Specific cities/states covered
- `businessHoursPlaceholder`: Official operating hours
- `registrationPlaceholder`: Company registration / GSTIN reference
- `TESTIMONIAL_SLOTS` & `PROJECT_SCOPES`: Replace with real client-authorized testimonials and authentic site photographs when approved for publication.
