import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { SURVEY_SERVICES, buildWhatsAppUrl, type SchematicType } from "../data/siteData";
import {
  ButtonLink,
  CinematicPageHero,
  MotionReveal,
  SectionHeading,
} from "../components/ui/Primitives";
import SurveyingServicesSection from "../components/SurveyingServicesSection";

import imgServicesHero from "../assets/images/scope_topographical_fieldwork_1795799863317.jpg";
import imgTopoDetail from "../assets/images/service_topographical_1795798057631.jpg";
import imgTotalStationDetail from "../assets/images/about_total_station_fieldwork_1795795223126.jpg";
import imgBoundaryDetail from "../assets/images/service_hadbastu_1795798054522.jpg";
import imgContourDetail from "../assets/images/scope_contour_sloped_terrain_1795799881524.jpg";
import imgLayoutDetail from "../assets/images/scope_column_grid_marking_1795799865918.jpg";
import imgAsBuiltDetail from "../assets/images/service_measured_drawings_1795798059949.jpg";

const DISCIPLINE_PHOTO_MAP: Record<SchematicType, { src: string; alt: string }> = {
  topographical: {
    src: imgTopoDetail,
    alt: "Land surveyor operating a Total Station on sloped terrain for topographical mapping",
  },
  "total-station": {
    src: imgTotalStationDetail,
    alt: "Surveyor setting up Total Station control traverse measurements on a civil site",
  },
  boundary: {
    src: imgBoundaryDetail,
    alt: "Aerial view of demarcated land parcels and boundary limits",
  },
  contour: {
    src: imgContourDetail,
    alt: "Sloped rolling terrain surveyed for elevation grid and contour interval mapping",
  },
  layout: {
    src: imgLayoutDetail,
    alt: "Construction surveyors setting out column centerlines and foundation grids on site",
  },
  "as-built": {
    src: imgAsBuiltDetail,
    alt: "Measured architectural and as-built CAD engineering reference drawings",
  },
};

export default function ServicesPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location.hash]);

  return (
    <div className="bg-transparent text-[#F5EFE9]">
      {/* Cinematic Dark Page Hero */}
      <CinematicPageHero
        eyebrow="SURVEYING CAPABILITIES"
        title="Precision Surveying Services From Reconnaissance to Handover"
        description="Explore all 13 land and engineering surveying services delivered by GeoAxis Surveys, along with detailed field methodologies and CAD-ready deliverables."
        backgroundImage={imgServicesHero}
        backgroundAlt="Professional land surveyor operating a Total Station across a commercial development site"
      >
        {/* Quick Jump Index */}
        <nav
          aria-label="Jump to core surveying discipline"
          className="mt-[32px] pt-[24px] border-t border-white/[0.11] flex flex-wrap gap-[10px]"
        >
          {SURVEY_SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="px-[14px] py-[9px] rounded-full bg-white/[0.05] backdrop-blur-xl border border-white/[0.11] text-[#C9BEB4] text-[13px] font-medium no-underline hover:bg-[#E85D04] hover:border-[#FF7A1A] hover:text-white transition-colors duration-200 whitespace-nowrap"
            >
              {service.code}. {service.name}
            </a>
          ))}
        </nav>
      </CinematicPageHero>

      {/* Complete 13-Service Dark Image Card Grid */}
      <SurveyingServicesSection />

      {/* Detailed Core Methodology & Deliverables Breakdown */}
      <section className="py-[72px] sm:py-[88px] lg:py-[104px] bg-white/[0.02]">
        <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
          <MotionReveal>
            <div className="mb-[48px]">
              <SectionHeading
                eyebrow="Technical Methodology & Handover"
                title="Field Execution Standards Across Core Disciplines"
                description="Detailed scope breakdowns outlining our station setup procedures, verification checks, and CAD-ready deliverables."
              />
            </div>
          </MotionReveal>

          <div className="flex flex-col gap-[36px]">
            {SURVEY_SERVICES.map((service, idx) => {
              const photo = DISCIPLINE_PHOTO_MAP[service.schematicType];
              return (
                <MotionReveal key={service.id} delay={0.04}>
                  <article
                    id={service.id}
                    className="group scroll-mt-[96px] bg-white/[0.05] backdrop-blur-xl rounded-[22px] border border-white/[0.11] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] grid grid-cols-1 lg:grid-cols-12 hover:border-[#E85D04]/45 transition-colors duration-300"
                  >
                    <div
                      className={`lg:col-span-5 bg-white/[0.02] flex flex-col justify-between border-b lg:border-b-0 ${
                        idx % 2 === 0 ? "lg:border-r" : "lg:order-2 lg:border-l"
                      } border-white/[0.11]`}
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-transparent">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-[52px] bg-gradient-to-t from-[#1a0f09] to-transparent"
                        />
                      </div>

                      <div className="p-[24px] flex flex-col gap-[12px]">
                        <h3 className="font-sans text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FF8A3D] m-0">
                          Ideal Applications
                        </h3>
                        <ul className="flex flex-col gap-[8px] list-none p-0 m-0">
                          {service.idealFor.map((useCase) => (
                            <li
                              key={useCase}
                              className="flex items-start gap-[8px] text-[13px] text-[#C9BEB4] leading-[1.58]"
                            >
                              <Check
                                className="w-[15px] h-[15px] text-[#FF8A3D] shrink-0 mt-[3px]"
                                aria-hidden="true"
                              />
                              <span>{useCase}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="lg:col-span-7 p-[24px] sm:p-[32px] flex flex-col justify-between gap-[24px]">
                      <div className="flex flex-col gap-[14px]">
                        <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FF8A3D] tabular-nums">
                          Discipline {service.code}
                        </span>
                        <h2 className="type-subsection-title font-bold text-[#F5EFE9] m-0">
                          {service.name}
                        </h2>
                        <p className="type-body text-[#C9BEB4] m-0">
                          {service.fullDescription}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px] pt-[10px]">
                          <div>
                            <h3 className="font-sans text-[13px] font-semibold text-[#F5EFE9] mb-[10px] mt-0">
                              Field Methodology
                            </h3>
                            <ul className="flex flex-col gap-[8px] list-none p-0 m-0">
                              {service.methodology.map((step) => (
                                <li
                                  key={step}
                                  className="text-[13px] text-[#C9BEB4] leading-[1.58] flex items-start gap-[8px]"
                                >
                                  <span
                                    className="text-[#FF8A3D] font-bold shrink-0"
                                    aria-hidden="true"
                                  >
                                    ·
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h3 className="font-sans text-[13px] font-semibold text-[#F5EFE9] mb-[10px] mt-0">
                              Standard Deliverables
                            </h3>
                            <ul className="flex flex-col gap-[8px] list-none p-0 m-0">
                              {service.deliverables.map((del) => (
                                <li
                                  key={del}
                                  className="text-[13px] text-[#C9BEB4] leading-[1.58] flex items-start gap-[8px]"
                                >
                                  <Check
                                    className="w-[15px] h-[15px] text-[#FF8A3D] shrink-0 mt-[3px]"
                                    aria-hidden="true"
                                  />
                                  <span>{del}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="pt-[20px] border-t border-white/[0.11] flex flex-wrap items-center gap-[12px]">
                        <ButtonLink to={`/contact?service=${service.id}`} variant="primary" size="md">
                          Request Quotation
                          <ArrowRight className="w-[15px] h-[15px]" aria-hidden="true" />
                        </ButtonLink>
                        <ButtonLink
                          href={buildWhatsAppUrl(
                            `Hello GeoAxis Surveys, I would like to enquire about ${service.name} for our project site.`
                          )}
                          external
                          variant="whatsapp"
                          size="md"
                        >
                          <MessageCircle className="w-[15px] h-[15px]" aria-hidden="true" />
                          Enquire on WhatsApp
                        </ButtonLink>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
