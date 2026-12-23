import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, FileText, Info } from "lucide-react";
import { PROJECT_SCOPES, type SchematicType } from "../data/siteData";
import {
  ButtonLink,
  CinematicPageHero,
  EASE_SMOOTH,
  VIEWPORT_ONCE,
} from "../components/ui/Primitives";

import imgProjectsHero from "../assets/images/scope_cinematic_hilltop_backdrop_1795800746296.jpg";
import imgTopoScope from "../assets/images/scope_topographical_fieldwork_1795799863317.jpg";
import imgLayoutScope from "../assets/images/scope_column_grid_marking_1795799865918.jpg";
import imgContourScope from "../assets/images/scope_contour_sloped_terrain_1795799881524.jpg";
import imgBoundaryScope from "../assets/images/service_alienation_1795798056676.jpg";
import imgTraverseScope from "../assets/images/service_alignment_surveys_1795798064864.jpg";
import imgAsBuiltScope from "../assets/images/service_measured_drawings_1795798059949.jpg";

const FILTER_CATEGORIES = [
  "All Scopes",
  "Topographical Survey",
  "Total Station Survey",
  "Boundary Survey",
  "Contour Survey",
  "Layout & Building Marking",
  "As-Built Survey",
];

const GALLERY_IMAGE_MAP: Record<SchematicType, { src: string; alt: string }> = {
  topographical: {
    src: imgTopoScope,
    alt: "Illustrative fieldwork photograph of a surveyor operating a Total Station on a commercial land development site",
  },
  layout: {
    src: imgLayoutScope,
    alt: "Illustrative construction-site photograph of surveyors marking structural column centerlines and foundation grids",
  },
  contour: {
    src: imgContourScope,
    alt: "Illustrative landscape photograph of sloped terrain and elevation grid contour surveying activity",
  },
  boundary: {
    src: imgBoundaryScope,
    alt: "Illustrative land parcel photograph with boundary demarcation markers along an access road",
  },
  "total-station": {
    src: imgTraverseScope,
    alt: "Illustrative civil corridor survey photograph with Total Station control setup along an alignment route",
  },
  "as-built": {
    src: imgAsBuiltScope,
    alt: "Illustrative technical documentation photograph showing measured architectural and as-built CAD plans",
  },
};

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Scopes");
  const prefersReducedMotion = Boolean(useReducedMotion());

  const filteredScopes =
    selectedCategory === "All Scopes"
      ? PROJECT_SCOPES
      : PROJECT_SCOPES.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-transparent text-[#F5EFE9]">
      {/* Cinematic Dark Page Hero */}
      <CinematicPageHero
        eyebrow="PROJECT SCOPE GALLERY"
        title="Surveying Applications & Representative Field Scopes"
        description="Explore how GeoAxis Surveys structures field control, coordinate capture, and engineering deliverables across land development, construction, and civil infrastructure engagements."
        backgroundImage={imgProjectsHero}
        backgroundAlt="Wide cinematic view of a land surveyor operating a Total Station overlooking a development valley at golden hour"
      />

      {/* Gallery Section */}
      <section className="py-[72px] sm:py-[88px] lg:py-[104px] bg-transparent">
        <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
          {/* Transparent Illustrative Photography Policy Notice */}
          <div className="mb-[32px] p-[20px] rounded-[18px] bg-white/[0.05] backdrop-blur-xl border border-white/[0.11] flex items-start gap-[12px]">
            <Info className="w-[18px] h-[18px] text-[#FF8A3D] shrink-0 mt-[2px]" aria-hidden="true" />
            <p className="text-[13px] text-[#C9BEB4] leading-[1.68] m-0">
              <strong className="text-[#F5EFE9]">Representative scope photography:</strong>{" "}
              The fieldwork photographs below serve as illustrative examples of each surveying workflow and deliverable format. Client-specific site records and completed project photographs are shared exclusively with written client authorization.
            </p>
          </div>

          {/* Interactive Dark Category Filter Bar */}
          <div
            role="group"
            aria-label="Filter project scopes by survey type"
            className="flex flex-wrap items-center gap-[8px] mb-[40px]"
          >
            {FILTER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`px-[16px] py-[10px] rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer transition-colors duration-200 ${
                    active
                      ? "bg-[#E85D04] text-white border border-[#E85D04] shadow-[0_6px_18px_rgba(232,93,4,0.28)]"
                      : "bg-white/[0.05] backdrop-blur-xl text-[#C9BEB4] border border-white/[0.11] hover:border-[#E85D04]/60 hover:text-[#F5EFE9]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Responsive Photographic Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] lg:gap-[28px] xl:gap-[32px]">
            {filteredScopes.map((item, idx) => {
              const photo = GALLERY_IMAGE_MAP[item.schematicType];
              const cardDelay = (idx % 3) * 0.08;

              return (
                <motion.article
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.54, delay: cardDelay, ease: EASE_SMOOTH }}
                  className="group h-full bg-white/[0.05] backdrop-blur-xl rounded-[22px] border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] overflow-hidden flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-[5px] hover:border-[#E85D04]/60 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_56px_rgba(0,0,0,0.5),0_0_0_1px_rgba(232,93,4,0.18)]"
                >
                  <div className="flex flex-col flex-1">
                    {/* 16:9 Landscape Photograph with Dark Overlay & Orange Seam */}
                    <div className="relative w-full aspect-[16/9] bg-white/[0.02] overflow-hidden shrink-0">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center block transition-transform duration-500 ease-out group-hover:scale-[1.05] will-change-transform"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[64px] hidden"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#E85D04] via-[#E85D04]/45 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </div>

                    {/* Card Details */}
                    <div className="p-[24px] flex flex-col gap-[12px]">
                      <p className="text-[11px] font-semibold tracking-[0.1em] uppercase m-0 leading-[1.5]">
                        <span className="text-[#FF8A3D]">{item.category}</span>
                        <span aria-hidden="true" className="text-[#A89B90]">
                          {" · "}
                        </span>
                        <span className="text-[#A89B90]">{item.siteType}</span>
                      </p>
                      <h2 className="type-card-title text-[#F5EFE9] m-0">
                        {item.title}
                      </h2>
                      <p className="text-[14px] font-normal text-[#C9BEB4] leading-[1.66] m-0">
                        {item.scopeSummary}
                      </p>
                      <ul className="flex flex-col gap-[7px] list-none p-0 pt-[6px] m-0">
                        {item.workflowNotes.map((note) => (
                          <li
                            key={note}
                            className="flex items-start gap-[8px] text-[13px] text-[#C9BEB4]"
                          >
                            <Check
                              className="w-[15px] h-[15px] text-[#FF8A3D] shrink-0 mt-[3px]"
                              aria-hidden="true"
                            />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Deliverables & Action Footer */}
                  <div className="px-[24px] py-[16px] border-t border-white/[0.11] bg-white/[0.02] flex flex-col gap-[12px]">
                    <div className="flex items-center gap-[8px] text-[12px]">
                      <FileText
                        className="w-[14px] h-[14px] text-[#FF8A3D] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[#F5EFE9] font-medium">{item.deliverableFormat}</span>
                    </div>
                    <ButtonLink
                      to={`/contact?service=${item.serviceId}`}
                      variant="outline-accent"
                      size="sm"
                      className="w-full"
                    >
                      Enquire About Similar Scope
                      <ArrowRight
                        className="w-[14px] h-[14px] transition-transform duration-200 group-hover:translate-x-[3px]"
                        aria-hidden="true"
                      />
                    </ButtonLink>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
