import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { ParallaxImage } from "./ui/Primitives";

import imgCinematicBackdrop from "../assets/images/scope_cinematic_hilltop_backdrop_1795800746296.jpg";
import imgTopographicalScope from "../assets/images/scope_topographical_fieldwork_1795799863317.jpg";
import imgColumnGridScope from "../assets/images/scope_column_grid_marking_1795799865918.jpg";
import imgContourTerrainScope from "../assets/images/scope_contour_sloped_terrain_1795799881524.jpg";

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];
const VIEWPORT_ONCE = { once: true, amount: "some" as const };

interface DarkProjectScopeCard {
  id: string;
  category: string;
  title: string;
  description: string;
  deliverables: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

const DARK_PROJECT_SCOPES: DarkProjectScopeCard[] = [
  {
    id: "topographical-mapping",
    category: "TOPOGRAPHICAL SURVEY · COMMERCIAL / INSTITUTIONAL SITE SCOPE",
    title: "Pre-Design Topographical & Utility Mapping",
    description:
      "Comprehensive ground feature capture including existing buildings, access roads, trees, drainage channels, and spot levels for architectural planning.",
    deliverables: "AutoCAD DWG · PDF · CSV Coordinates",
    href: "/services#topographical-survey",
    imageSrc: imgTopographicalScope,
    imageAlt:
      "Professional land surveyor operating a Leica-style Total Station mounted on a tripod across an expansive land development site",
  },
  {
    id: "structural-grid-marking",
    category: "LAYOUT & BUILDING MARKING · MULTI-STOREY CONSTRUCTION SCOPE",
    title: "Structural Column & Foundation Grid Marking",
    description:
      "Setting out primary structural grid axes, footing corners, and column centerlines directly from approved structural CAD files using Total Station coordinates.",
    deliverables: "On-Site Stakeout · Reference Coordinate Sheet",
    href: "/services#layout-building-marking",
    imageSrc: imgColumnGridScope,
    imageAlt:
      "Land surveyors operating a Total Station and survey prism pole near foundation excavations and structural column grid markers on a multi-storey building site",
  },
  {
    id: "elevation-contour-mapping",
    category: "CONTOUR SURVEY · SLOPED & LARGE-PARCEL LAND DEVELOPMENT",
    title: "Elevation Grid & Contour Interval Mapping",
    description:
      "Systematic RL grid observation and contour interval generation supporting earthwork balancing, road longitudinal grading, and drainage routing.",
    deliverables: "Contour DWG · RL Spot Level Table · Profiles",
    href: "/services#contour-survey",
    imageSrc: imgContourTerrainScope,
    imageAlt:
      "Elevated landscape photograph of sloped rolling terrain and large-parcel land development with a surveying crew recording elevation grid intervals",
  },
];

export default function ProjectScopesSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="project-scopes"
      aria-labelledby="project-scopes-heading"
      className="relative bg-transparent text-[#F5EFE9] border-y border-white/[0.11] overflow-x-clip"
    >
      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px] py-[80px] sm:py-[96px] lg:py-[112px]">
        {/* Section Header / Cinematic Introduction */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[28px] mb-[48px] sm:mb-[60px]">
          <div className="max-w-[820px] flex flex-col gap-[14px]">
            {/* Eyebrow */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.52, ease: EASE_SMOOTH }}
              className="text-[12px] sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-[#FF8A3D] m-0"
            >
              PROJECT SCOPES &amp; FIELD CAPABILITIES
            </motion.p>

            {/* Main Heading — Line-by-Line Masked Reveal */}
            <h2
              id="project-scopes-heading"
              className="type-section-title text-[#F5EFE9] m-0"
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: "100%" }}
                  whileInView={{ opacity: 1, y: "0%" }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.65, delay: 0.1, ease: EASE_SMOOTH }}
                >
                  STRUCTURED SURVEYING WORKFLOWS
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: "100%" }}
                  whileInView={{ opacity: 1, y: "0%" }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.65, delay: 0.2, ease: EASE_SMOOTH }}
                >
                  ACROSS SITE TYPES
                </motion.span>
              </span>
            </h2>

            {/* Supporting Description */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.56, delay: 0.3, ease: EASE_SMOOTH }}
              className="type-lead text-[#C9BEB4] max-w-[660px] m-0"
            >
              Explore our surveying capabilities across land development, construction, infrastructure and engineering projects.
            </motion.p>
          </div>

          {/* Secondary Orange Outlined CTA */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.52, delay: 0.38, ease: EASE_SMOOTH }}
            className="shrink-0"
          >
            <Link
              to="/projects"
              className="group inline-flex items-center justify-center gap-[10px] min-h-[46px] px-[22px] py-[12px] rounded-full border border-[#E85D04] bg-white/[0.05] backdrop-blur-xl text-[#F5EFE9] hover:text-white text-[13px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap no-underline transition-[background-color,border-color,color,box-shadow] duration-200 hover:bg-[#E85D04] hover:border-[#FF7A1A] hover:shadow-[0_8px_24px_rgba(232,93,4,0.28)] focus-visible:outline-2 focus-visible:outline-[#FF7A1A] focus-visible:outline-offset-2"
            >
              <span>BROWSE ALL SCOPES</span>
              <ArrowRight
                className="w-[15px] h-[15px] text-[#FF8A3D] group-hover:text-white transition-[transform,color] duration-200 group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>

        {/* Wide parallax landscape banner card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.85, ease: EASE_SMOOTH }}
          className="mb-[28px] lg:mb-[36px]"
        >
          <ParallaxImage
            src={imgCinematicBackdrop}
            alt="Surveyor with a Total Station on a hilltop overlooking a development valley at golden hour"
            strength={80}
            className="hk-card !rounded-[28px] w-full aspect-[16/9] sm:aspect-[21/8]"
            imgClassName="object-[70%_center]"
          />
        </motion.div>

        {/* 3-Column Desktop / 2-Column Tablet / 1-Column Mobile Dark Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] lg:gap-[28px] xl:gap-[32px]">
          {DARK_PROJECT_SCOPES.map((card, index) => {
            const cardDelay = index * 0.13;
            return (
              <motion.article
                key={card.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.62,
                  delay: cardDelay,
                  ease: EASE_SMOOTH,
                }}
                className="group h-full md:last:col-span-2 md:last:w-[calc(50%-12px)] md:last:mx-auto lg:last:col-span-1 lg:last:w-auto lg:last:mx-0 bg-white/[0.05] backdrop-blur-xl rounded-[22px] border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] overflow-hidden flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-[5px] hover:border-[#E85D04]/60 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_56px_rgba(0,0,0,0.5),0_0_0_1px_rgba(232,93,4,0.18)]"
              >
                {/* Top 16:9 Landscape Photograph + Body */}
                <div className="flex flex-col flex-1">
                  {/* Landscape Photograph Header (~42% card visual weight) */}
                  <div className="relative w-full aspect-[16/9] bg-white/[0.02] overflow-hidden shrink-0">
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.72,
                        delay: cardDelay + 0.08,
                        ease: EASE_SMOOTH,
                      }}
                      className="w-full h-full will-change-transform"
                    >
                      <img
                        src={card.imageSrc}
                        alt={card.imageAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center block transition-transform duration-500 ease-out group-hover:scale-[1.05] will-change-transform"
                      />
                    </motion.div>

                    {/* Subtle Cinematic Dark Grounding Scrim & Orange Seam Accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[56px] hidden"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#E85D04] via-[#E85D04]/45 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </div>

                  {/* Card Text Body */}
                  <div className="p-[24px] sm:p-[26px] flex flex-col flex-1 justify-between gap-[18px]">
                    <div className="flex flex-col gap-[10px]">
                      {/* Small Orange Category Label (Clean Unboxed Text) */}
                      <p className="text-[11px] font-semibold tracking-[0.11em] uppercase text-[#FF8A3D] group-hover:text-[#FFA366] transition-colors duration-200 leading-[1.5] m-0">
                        {card.category}
                      </p>

                      {/* White Sora Card Title */}
                      <h3 className="type-card-title text-[#F5EFE9] m-0">
                        {card.title}
                      </h3>

                      {/* Readable Light-Grey Description */}
                      <p className="text-[14px] font-normal text-[#C9BEB4] leading-[1.68] m-0">
                        {card.description}
                      </p>
                    </div>

                    {/* Interactive EXPLORE SCOPE Link */}
                    <div className="pt-[2px]">
                      <Link
                        to={card.href}
                        className="inline-flex items-center gap-[6px] min-h-[36px] text-[12px] font-semibold tracking-[0.12em] uppercase text-[#FF8A3D] hover:text-[#FFA366] transition-colors duration-200 no-underline rounded-[4px] focus-visible:outline-2 focus-visible:outline-[#FF7A1A] focus-visible:outline-offset-2"
                      >
                        <span>EXPLORE SCOPE</span>
                        <ArrowRight
                          className="w-[14px] h-[14px] transition-transform duration-200 group-hover:translate-x-[4px]"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Deliverables Footer with Orange Document Icon */}
                <div className="px-[24px] sm:px-[26px] py-[15px] border-t border-white/[0.11] bg-white/[0.02] flex items-center gap-[10px]">
                  <FileText
                    className="w-[15px] h-[15px] text-[#FF8A3D] shrink-0 transition-[color,filter,transform] duration-300 group-hover:text-[#FFA366] group-hover:scale-[1.08] group-hover:drop-shadow-[0_0_8px_rgba(232,93,4,0.55)]"
                    aria-hidden="true"
                  />
                  <p className="text-[12.5px] font-medium text-[#F5EFE9] leading-[1.45] m-0">
                    {card.deliverables}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
