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
      className="py-[76px] sm:py-[92px] lg:py-[110px] bg-[#061522] border-b border-white/12 overflow-x-clip"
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
          <p className="text-[12px] sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#E85D04] m-0">
            WHAT WE DO
          </p>
          <h2
            id="our-surveying-services-heading"
            className="font-editorial text-[32px] sm:text-[40px] lg:text-[46px] xl:text-[50px] font-bold text-white leading-[1.15] tracking-[-0.01em] m-0"
          >
            OUR SURVEYING SERVICES
          </h2>
          <p className="text-[15px] sm:text-[16px] lg:text-[17px] text-[#C4D0DC] leading-[1.7] mt-[4px] mb-0">
            Comprehensive land surveying and engineering solutions delivered with precision, modern technology and professional expertise.
          </p>
        </motion.div>

        {/* Responsive 4-Column Large Desktop / 3-Column Laptop / 2-Column Tablet / 1-Column Mobile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[24px] xl:gap-[26px]">
          {CORE_SERVICES_CATALOG.map((service, index) => {
            const Icon = SERVICE_ICON_MAP[service.iconKey];
            const image = SERVICE_IMAGE_MAP[service.iconKey];
            const cardDelay = (index % 4) * 0.07;

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.5, delay: cardDelay, ease: EASE_SMOOTH }}
                className="group h-full bg-[#0D2235] rounded-[14px] border border-white/12 border-t-[3px] border-t-[#E85D04] shadow-[0_12px_30px_rgba(0,0,0,0.34)] flex flex-col overflow-hidden transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-[5px] hover:border-[#E85D04]/60 hover:border-t-[#FF7A1A] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_22px_rgba(232,93,4,0.14)]"
              >
                {/* Top Photograph + Overlapping Circular Orange Icon Badge */}
                <div className="relative">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#0A1B2A]">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] will-change-transform"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[44px] bg-gradient-to-t from-[#0D2235]/85 to-transparent"
                    />
                  </div>

                  {/* Overlapping Circular Icon Badge at Bottom-Right */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{ duration: 0.4, delay: cardDelay + 0.08, ease: EASE_SMOOTH }}
                    className="absolute -bottom-[22px] right-[16px] z-10 w-[44px] h-[44px] rounded-[var(--radius-full)] bg-[#E85D04] text-white border-[3px] border-[#0D2235] shadow-[0_8px_20px_rgba(0,0,0,0.45)] flex items-center justify-center transition-[transform,background-color] duration-200 group-hover:scale-110 group-hover:bg-[#FF7A1A]"
                    aria-hidden="true"
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </motion.div>
                </div>

                {/* Card Body */}
                <div className="px-[20px] pt-[28px] pb-[20px] grow flex flex-col justify-between gap-[16px]">
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="font-editorial text-[19px] font-bold text-white leading-[1.3] m-0">
                      {service.name}
                    </h3>
                    <p className="text-[13px] text-[#C4D0DC] leading-[1.62] m-0">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-[12px] border-t border-white/12">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="group/link inline-flex items-center gap-[6px] min-h-[34px] text-[13px] font-semibold text-[#E85D04] hover:text-[#FF7A1A] transition-colors duration-200 cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A1A] rounded-[6px]"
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
            className="fixed inset-0 z-50 bg-[#040E17]/82 backdrop-blur-[4px] flex items-center justify-center p-[16px] sm:p-[24px]"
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
              className="w-full max-w-[680px] max-h-[90vh] overflow-y-auto bg-[#0D2235] rounded-[14px] border border-white/15 shadow-[0_28px_72px_rgba(0,0,0,0.68)]"
            >
              {/* Modal Top Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#061522]">
                <img
                  src={SERVICE_IMAGE_MAP[activeService.iconKey].src}
                  alt={SERVICE_IMAGE_MAP[activeService.iconKey].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[72px] bg-gradient-to-t from-[#0D2235] to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  aria-label="Close service details"
                  className="absolute top-[14px] right-[14px] w-[40px] h-[40px] rounded-[var(--radius-full)] bg-[#061522]/85 text-white border border-white/25 flex items-center justify-center hover:bg-[#E85D04] hover:border-[#FF7A1A] transition-colors duration-200 cursor-pointer"
                >
                  <X className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-[24px] sm:p-[32px] flex flex-col gap-[20px]">
                <div>
                  <p className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#E85D04] m-0">
                    GEOAXIS SURVEYS · SERVICE {activeService.code}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="font-editorial text-[26px] sm:text-[30px] font-bold text-white leading-[1.2] mt-[6px] mb-0"
                  >
                    {activeService.name}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] text-[#C4D0DC] leading-[1.7] mt-[10px] mb-0">
                    {activeService.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px] pt-[16px] border-t border-white/12">
                  <div>
                    <h4 className="font-sans text-[13px] font-semibold text-white mb-[10px] mt-0">
                      Typical Survey Scope
                    </h4>
                    <ul className="flex flex-col gap-[8px] list-none p-0 m-0">
                      {activeService.scopeHighlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-[8px] text-[13px] text-[#C4D0DC] leading-[1.58]"
                        >
                          <Check
                            className="w-[15px] h-[15px] text-[#E85D04] shrink-0 mt-[3px]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-sans text-[13px] font-semibold text-white mb-[10px] mt-0">
                      Standard Deliverables
                    </h4>
                    <ul className="flex flex-col gap-[8px] list-none p-0 m-0">
                      {activeService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-[8px] text-[13px] text-[#C4D0DC] leading-[1.58]"
                        >
                          <Check
                            className="w-[15px] h-[15px] text-[#FF7A1A] shrink-0 mt-[3px]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-[16px] border-t border-white/12 flex flex-col sm:flex-row items-stretch sm:items-center gap-[12px]">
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
