import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  FileCode2,
  FileText,
  Table2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import heroSurveyImg from "../assets/images/hero_cinematic_surveyor_1795796602815.jpg";
import {
  BRAND_INFO,
  DELIVERABLES,
  TESTIMONIAL_SLOTS,
  buildWhatsAppUrl,
} from "../data/siteData";
import { ButtonLink, SectionHeading, MotionReveal, EASE_SMOOTH } from "../components/ui/Primitives";
import AboutCompanySection from "../components/AboutCompanySection";
import SurveyingServicesSection from "../components/SurveyingServicesSection";
import ProjectScopesSection from "../components/ProjectScopesSection";
import WhyGeoAxisSection from "../components/WhyGeoAxisSection";
import ContactFormSection from "../components/ContactFormSection";

const DELIVERABLE_ICONS = [FileCode2, FileText, Table2, MapPin];

export default function HomePage() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div className="bg-[#061522] text-white">
      {/* 1. Full-Screen Cinematic Surveying Hero Section */}
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden bg-[#061522] min-h-[100svh] flex items-center justify-center"
      >
        {/* Background Photograph with Slow Cinematic Zoom */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { scale: 1 }}
          animate={prefersReducedMotion ? undefined : { scale: 1.07 }}
          transition={{ duration: 24, ease: "easeOut" }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <img
            src={heroSurveyImg}
            alt="Professional land surveyor operating a Leica-style Total Station on a tripod at golden hour on a civil engineering site"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[38%_center] sm:object-center"
          />
        </motion.div>

        {/* Deep Navy & Atmospheric Dark Overlay for High-Contrast Readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-b from-[#061522]/82 via-[#0A1B2A]/58 to-[#061522]/96"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(10,27,42,0.44)_0%,rgba(6,21,34,0.78)_100%)]"
        />

        {/* Centered Hero Content */}
        <div className="relative z-20 w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px] pt-[124px] pb-[88px] sm:pt-[140px] sm:pb-[104px] lg:pt-[148px] lg:pb-[112px]">
          <div className="max-w-[960px] mx-auto text-center flex flex-col items-center gap-[22px] lg:gap-[26px]">
            {/* Eyebrow Text Reveal */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_SMOOTH }}
              className="flex flex-wrap items-center justify-center gap-x-[12px] gap-y-[4px] text-[#E85D04] m-0"
            >
              <span className="text-[13px] sm:text-[14px] lg:text-[15px] font-bold tracking-[0.14em]">
                GEOAXIS SURVEYS
              </span>
              <span
                aria-hidden="true"
                className="inline-block w-[1px] h-[14px] bg-[#E85D04]/60"
              />
              <span className="text-[11px] sm:text-[12px] lg:text-[13px] font-semibold tracking-[0.18em]">
                LAND &amp; ENGINEERING SURVEYS
              </span>
            </motion.p>

            {/* Line-by-Line Masked Centered Heading Reveal */}
            <h1
              id="hero-heading"
              className="font-editorial text-[42px] sm:text-[58px] md:text-[66px] lg:text-[76px] xl:text-[84px] font-bold text-white leading-[1.06] tracking-[-0.015em] m-0"
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{ duration: 0.68, delay: 0.16, ease: EASE_SMOOTH }}
                >
                  YOUR LAND.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: "100%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{ duration: 0.68, delay: 0.3, ease: EASE_SMOOTH }}
                >
                  OUR PRECISION.
                </motion.span>
              </span>
            </h1>

            {/* Supporting Description Reveal */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.44, ease: EASE_SMOOTH }}
              className="text-[15px] sm:text-[17px] lg:text-[19px] text-[#C4D0DC] leading-[1.72] max-w-[640px] lg:max-w-[740px] mx-auto m-0"
            >
              Delivering precise land surveying, topographical mapping, contour surveys, layout marking and engineering survey solutions with reliable technology and professional expertise.
            </motion.p>

            {/* Staggered Centered CTA Buttons */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-[14px] sm:gap-[18px] pt-[12px]">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.56, ease: EASE_SMOOTH }}
                className="w-full sm:w-auto"
              >
                <ButtonLink
                  to="/contact"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto min-w-[196px] lg:min-w-[216px] tracking-[0.08em]"
                >
                  <span>CONTACT US</span>
                  <ArrowRight
                    className="w-[16px] h-[16px] transition-transform duration-200 group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.66, ease: EASE_SMOOTH }}
                className="w-full sm:w-auto"
              >
                <ButtonLink
                  href={BRAND_INFO.phoneHref}
                  variant="ghost-light"
                  size="lg"
                  className="w-full sm:w-auto min-w-[196px] lg:min-w-[216px] tracking-[0.08em]"
                  ariaLabel={`Call GeoAxis Surveys at ${BRAND_INFO.phoneDisplay}`}
                >
                  <Phone className="w-[16px] h-[16px]" aria-hidden="true" />
                  <span>CALL NOW</span>
                </ButtonLink>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Animated About GeoAxis Surveys Two-Column Section */}
      <AboutCompanySection />

      {/* 3. Our Surveying Services (13 Dark Image Service Cards) */}
      <SurveyingServicesSection />

      {/* 4. Project Scopes & Field Capabilities (Design 01 Dark Cinematic Card Grid) */}
      <ProjectScopesSection />

      {/* 5. Why GeoAxis Surveys */}
      <WhyGeoAxisSection />

      {/* 6. Survey Deliverables */}
      <section
        aria-labelledby="deliverables-heading"
        className="py-[72px] sm:py-[88px] lg:py-[104px] bg-[#0A1B2A] border-b border-white/12"
      >
        <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
          <MotionReveal>
            <div className="mb-[48px]">
              <SectionHeading
                headingId="deliverables-heading"
                eyebrow="Survey Deliverables"
                title="Engineering Outputs Ready for Design and Site Execution"
                description="Every completed engagement includes organized digital files and physical references agreed prior to field mobilization."
              />
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px] lg:gap-[24px]">
            {DELIVERABLES.map((item, idx) => {
              const Icon = DELIVERABLE_ICONS[idx % DELIVERABLE_ICONS.length];
              return (
                <MotionReveal key={item.id} delay={idx * 0.07}>
                  <div className="group h-full bg-[#0D2235] rounded-[14px] border border-white/12 shadow-[0_10px_28px_rgba(0,0,0,0.32)] p-[24px] flex flex-col justify-between gap-[16px] hover:-translate-y-[4px] hover:border-[#E85D04]/55 hover:shadow-[0_18px_40px_rgba(0,0,0,0.46)] transition-[transform,border-color,box-shadow] duration-300">
                    <div className="flex flex-col gap-[12px]">
                      <div className="w-[42px] h-[42px] rounded-[10px] bg-[#102B42] border border-white/14 flex items-center justify-center text-[#E85D04] group-hover:bg-[#E85D04] group-hover:text-white transition-colors duration-200">
                        <Icon className="w-[20px] h-[20px]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#E85D04] m-0">
                          {item.formatTag}
                        </p>
                        <h3 className="font-editorial text-[19px] font-semibold text-white mt-[6px] mb-0">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-[13px] text-[#C4D0DC] leading-[1.64] m-0">
                        {item.description}
                      </p>
                    </div>
                    <p className="text-[12px] text-[#8FA3B8] pt-[12px] border-t border-white/12 m-0">
                      {item.usage}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials (Strict Anti-Fabrication Verified Policy) */}
      <section
        aria-labelledby="testimonials-heading"
        className="py-[72px] sm:py-[88px] lg:py-[104px] bg-[#061522]"
      >
        <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
          <MotionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-[20px] mb-[44px]">
              <SectionHeading
                headingId="testimonials-heading"
                eyebrow="Client Testimonials & References"
                title="Verified Client Feedback Policy"
                description="GeoAxis Surveys publishes only authentic, attributable client reviews backed by written authorization. No synthetic quotes or anonymous endorsements appear on this website."
              />
              <ButtonLink
                href={buildWhatsAppUrl(
                  "Hello GeoAxis Surveys, I would like to request client references or share verified feedback for a completed survey."
                )}
                external
                variant="outline-accent"
                size="md"
              >
                <MessageCircle className="w-[16px] h-[16px]" aria-hidden="true" />
                Request References
              </ButtonLink>
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px] lg:gap-[28px]">
            {TESTIMONIAL_SLOTS.map((slot, idx) => (
              <MotionReveal key={slot.id} delay={idx * 0.08}>
                <div className="h-full bg-[#0D2235] rounded-[14px] border border-white/12 shadow-[0_10px_28px_rgba(0,0,0,0.3)] p-[26px] flex flex-col justify-between gap-[18px] hover:border-[#E85D04]/45 transition-colors duration-250">
                  <div className="flex flex-col gap-[10px]">
                    <div className="flex items-center gap-[8px] text-[12px] font-semibold text-[#C4D0DC]">
                      <ShieldCheck className="w-[16px] h-[16px] text-[#E85D04]" aria-hidden="true" />
                      <span>{slot.statusLabel}</span>
                    </div>
                    <h3 className="font-editorial text-[19px] font-semibold text-white m-0">
                      {slot.sector}
                    </h3>
                    <p className="text-[13px] text-[#C4D0DC] leading-[1.68] m-0">
                      {slot.placeholderGuidance}
                    </p>
                  </div>
                  <p className="text-[12px] text-[#8FA3B8] pt-[14px] border-t border-white/12 m-0">
                    Scope category: <span className="text-white font-medium">{slot.serviceType}</span>
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Contact and Quotation Form */}
      <ContactFormSection />
    </div>
  );
}
