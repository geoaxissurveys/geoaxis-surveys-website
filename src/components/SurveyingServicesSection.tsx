import React, { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  MessageCircle,
  X,
  MapPinned,
  FileSpreadsheet,
  Scissors,
  FileCheck2,
  Mountain,
  Crosshair,
  Ruler,
  Layers,
  Satellite,
  Map,
  ScanLine,
  Route,
  Calculator,
  type LucideIcon,
} from "lucide-react";
import { CORE_SERVICES_CATALOG, buildWhatsAppUrl, type CoreServiceCard } from "../data/siteData";
import { ButtonLink, EASE_SMOOTH, VIEWPORT_ONCE } from "./ui/Primitives";

import imgHadbastu from "../assets/images/service_hadbastu_1795798054522.jpg";
import img11eSketch from "../assets/images/service_11e_sketch_1795798056670.jpg";
import imgTatkalPodi from "../assets/images/service_tatkal_podi_1795798054465.jpg";
import imgAlienation from "../assets/images/service_alienation_1795798056676.jpg";
import imgTopographical from "../assets/images/service_topographical_1795798057631.jpg";
import imgMarking from "../assets/images/service_marking_staking_1795798059533.jpg";
import imgMeasured from "../assets/images/service_measured_drawings_1795798059949.jpg";
import imgGeotechnical from "../assets/images/service_geotechnical_1795798063100.jpg";
import imgDgps from "../assets/images/service_dgps_surveys_1795798062735.jpg";
import imgCadastral from "../assets/images/service_cadastral_mapping_1795798063151.jpg";
import imgLidar from "../assets/images/service_lidar_surveys_1795798063798.jpg";
import imgAlignment from "../assets/images/service_alignment_surveys_1795798064864.jpg";
import imgQuantity from "../assets/images/service_quantity_surveying_1795798066346.jpg";

const SERVICE_ICON_MAP: Record<CoreServiceCard["iconKey"], LucideIcon> = {
  hadbastu: MapPinned,
  "sketch-11e": FileSpreadsheet,
  "tatkal-podi": Scissors,
  alienation: FileCheck2,
  topographical: Mountain,
  marking: Crosshair,
  measured: Ruler,
  geotechnical: Layers,
  dgps: Satellite,
  cadastral: Map,
  lidar: ScanLine,
  alignment: Route,
  quantity: Calculator,
};

export const SERVICE_IMAGE_MAP: Record<CoreServiceCard["iconKey"], { src: string; alt: string }> = {
  hadbastu: {
    src: imgHadbastu,
    alt: "Aerial view of agricultural land parcels and property boundaries for Hadbastu survey",
  },
  "sketch-11e": {
    src: img11eSketch,
    alt: "Civil surveyor drafting a cadastral 11E Sketch subdivision plan on drafting paper",
  },
  "tatkal-podi": {
    src: imgTatkalPodi,
    alt: "Agricultural farmland marked with orange subdivision boundary stakes for Tatkal Podi survey",
  },
  alienation: {
    src: imgAlienation,
    alt: "Land parcel demarcated with concrete boundary pillars along an access road for Alienation survey",
  },
  topographical: {
    src: imgTopographical,
    alt: "Land surveyor operating a Total Station on uneven hillside terrain for Topographical Surveys",
  },
  marking: {
    src: imgMarking,
    alt: "Surveyor setting out structural building grid points with a Total Station on a construction site",
  },
  measured: {
    src: imgMeasured,
    alt: "Architectural and engineering CAD measured drawings with floor plans and measurement tools",
  },
  geotechnical: {
    src: imgGeotechnical,
    alt: "Geotechnical drilling rig and soil core sample trays inspected on site",
  },
  dgps: {
    src: imgDgps,
    alt: "Surveyor operating GNSS DGPS rover equipment in an open field",
  },
  cadastral: {
    src: imgCadastral,
    alt: "Detailed cadastral land parcel map showing geometric boundaries and road networks",
  },
  lidar: {
    src: imgLidar,
    alt: "Industrial mapping drone equipped with a LiDAR sensor surveying open terrain",
  },
  alignment: {
    src: imgAlignment,
    alt: "Road corridor alignment survey in progress with Total Station and safety cones",
  },
  quantity: {
    src: imgQuantity,
    alt: "Quantity surveyor reviewing earthwork cross-section drawings and elevation calculations",
  },
};

export default function SurveyingServicesSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeService, setActiveService] = useState<CoreServiceCard | null>(null);

  useEffect(() => {
    if (!activeService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveService(null);
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeService]);

  return (
    <section
      id="services"
      aria-labelledby="our-surveying-services-heading"
      className="py-[76px] sm:py-[92px] lg:py-[110px] bg-transparent border-b border-white/[0.11] overflow-x-clip"
    >
      <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.52, ease: EASE_SMOOTH }}
          className="text-center max-w-[780px] mx-auto mb-[54px] flex flex-col items-center gap-[10px]"
        >
          <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.18em] uppercase text-[#FF8A3D] m-0">
            WHAT WE DO
          </p>
          <h2
            id="our-surveying-services-heading"
            className="type-section-title text-[#F5EFE9] m-0"
          >
            OUR SURVEYING SERVICES
          </h2>
          <p className="type-lead text-[#C9BEB4] mt-[4px] mb-0">
            Comprehensive land surveying and engineering solutions delivered with precision, modern technology and professional expertise.
          </p>
        </motion.div>

        {/* Responsive 4-Column Large Desktop / 3-Column Laptop / 2-Column Tablet / 1-Column Mobile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[24px] xl:gap-[26px]">
          {CORE_SERVICES_CATALOG.map((service, index) => {
            const Icon = SERVICE_ICON_MAP[service.iconKey];
            const image = SERVICE_IMAGE_MAP[service.iconKey];
            const cardDelay = (index % 4) * 0.09;

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.75, delay: cardDelay, ease: EASE_SMOOTH }}
                className="group h-full bg-white/[0.05] backdrop-blur-xl rounded-[24px] border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] flex flex-col overflow-hidden transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[6px] hover:border-white/15 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_56px_rgba(0,0,0,0.5),0_0_0_1px_rgba(232,93,4,0.18)]"
              >
                {/* Top Photograph + Overlapping Circular Orange Icon Badge */}
                <div className="relative">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-white/[0.02]">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08] will-change-transform"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[44px] hidden"
                    />
                  </div>

                  {/* Overlapping Circular Icon Badge at Bottom-Right */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.4, delay: cardDelay + 0.08, ease: EASE_SMOOTH }}
                    className="absolute -bottom-[22px] right-[16px] z-10 w-[44px] h-[44px] rounded-[var(--radius-full)] bg-[#E85D04] text-white border-[3px] border-[#1a0f09] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] flex items-center justify-center transition-[transform,background-color] duration-200 group-hover:scale-110 group-hover:bg-[#FF7A1A]"
                    aria-hidden="true"
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </motion.div>
                </div>

                {/* Card Body */}
                <div className="px-[22px] pt-[30px] pb-[22px] grow flex flex-col justify-between gap-[16px]">
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="font-heading text-[18px] font-semibold tracking-[-0.015em] text-[#F5EFE9] leading-[1.3] m-0">
                      {service.name}
                    </h3>
                    <p className="text-[13.5px] font-normal text-[#C9BEB4] leading-[1.64] m-0">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-[12px] border-t border-white/[0.11]">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="group/link inline-flex items-center gap-[6px] min-h-[34px] text-[13px] font-semibold text-[#FF8A3D] hover:text-[#FFA366] transition-colors duration-200 cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A1A] rounded-[6px]"
                    >
                      <span>Learn More</span>
                      <ArrowRight
                        className="w-[15px] h-[15px] transition-transform duration-200 group-hover/link:translate-x-[4px]"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}

          {/* Closing CTA card keeps the grid even */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE_SMOOTH }}
            className="group h-full min-h-[260px] rounded-[24px] hk-glass-accent text-white p-[26px] flex flex-col justify-between gap-[20px] overflow-hidden relative"
          >
            <div aria-hidden="true" className="pointer-events-none absolute -right-[60px] -top-[60px] w-[200px] h-[200px] rounded-full bg-[#E85D04]/25 blur-[60px] transition-transform duration-700 group-hover:scale-125" />
            <div className="relative flex flex-col gap-[10px]">
              <p className="text-[11.5px] font-semibold tracking-[0.12em] uppercase text-[#F4A261] m-0">Not sure which survey?</p>
              <h3 className="font-heading text-[22px] font-semibold tracking-[-0.02em] leading-[1.2] text-white m-0">
                Tell us about your site and we'll recommend the right scope.
              </h3>
            </div>
            <div className="relative flex flex-wrap gap-[10px]">
              <ButtonLink to="/contact" variant="primary" size="sm">
                <span>Get a Quote</span>
                <ArrowRight className="w-[14px] h-[14px]" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={buildWhatsAppUrl()} external variant="whatsapp" size="sm">
                <MessageCircle className="w-[14px] h-[14px]" aria-hidden="true" />
                <span>WhatsApp</span>
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Reusable Dark Accessible Service Details Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            key="service-modal-backdrop"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[4px] flex items-center justify-center p-[16px] sm:p-[24px]"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: EASE_SMOOTH }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[680px] max-h-[90vh] overflow-y-auto bg-white/[0.05] backdrop-blur-xl rounded-[22px] border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)]"
            >
              {/* Modal Top Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-transparent">
                <img
                  src={SERVICE_IMAGE_MAP[activeService.iconKey].src}
                  alt={SERVICE_IMAGE_MAP[activeService.iconKey].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[72px] hidden"
                />
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label="Close service details"
                  className="absolute top-[14px] right-[14px] w-[40px] h-[40px] rounded-[var(--radius-full)] bg-transparent text-[#F5EFE9] border border-white/15 flex items-center justify-center hover:bg-[#E85D04] hover:border-[#FF7A1A] transition-colors duration-200 cursor-pointer"
                >
                  <X className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-[24px] sm:p-[32px] flex flex-col gap-[20px]">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FF8A3D] m-0">
                    GEOAXIS SURVEYS · SERVICE {activeService.code}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="type-subsection-title font-bold text-[#F5EFE9] mt-[6px] mb-0"
                  >
                    {activeService.name}
                  </h3>
                  <p className="type-body text-[#C9BEB4] mt-[10px] mb-0">
                    {activeService.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px] pt-[16px] border-t border-white/[0.11]">
                  <div>
                    <h4 className="font-sans text-[13px] font-semibold text-[#F5EFE9] mb-[10px] mt-0">
                      Typical Survey Scope
                    </h4>
                    <ul className="flex flex-col gap-[8px] list-none p-0 m-0">
                      {activeService.scopeHighlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-[8px] text-[13px] text-[#C9BEB4] leading-[1.58]"
                        >
                          <Check
                            className="w-[15px] h-[15px] text-[#FF8A3D] shrink-0 mt-[3px]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-sans text-[13px] font-semibold text-[#F5EFE9] mb-[10px] mt-0">
                      Standard Deliverables
                    </h4>
                    <ul className="flex flex-col gap-[8px] list-none p-0 m-0">
                      {activeService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-[8px] text-[13px] text-[#C9BEB4] leading-[1.58]"
                        >
                          <Check
                            className="w-[15px] h-[15px] text-[#FF8A3D] shrink-0 mt-[3px]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-[16px] border-t border-white/[0.11] flex flex-col sm:flex-row items-stretch sm:items-center gap-[12px]">
                  <ButtonLink
                    to={`/contact?service=${activeService.id}`}
                    variant="primary"
                    size="md"
                    className="w-full sm:w-auto"
                  >
                    <span>Request Quotation</span>
                    <ArrowRight className="w-[15px] h-[15px]" aria-hidden="true" />
                  </ButtonLink>

                  <ButtonLink
                    href={buildWhatsAppUrl(
                      `Hello GeoAxis Surveys, I would like to enquire about ${activeService.name} for our land/project site.`
                    )}
                    external
                    variant="whatsapp"
                    size="md"
                    className="w-full sm:w-auto"
                  >
                    <MessageCircle className="w-[15px] h-[15px]" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </ButtonLink>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
