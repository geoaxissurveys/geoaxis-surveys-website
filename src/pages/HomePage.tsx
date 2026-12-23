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
  CORE_SERVICES_CATALOG,
  DELIVERABLES,
  TESTIMONIAL_SLOTS,
  buildWhatsAppUrl,
} from "../data/siteData";
import {
  ButtonLink,
  SectionHeading,
  MotionReveal,
  EASE_SMOOTH,
  RevealWords,
  ParallaxImage,
  CountUp,
} from "../components/ui/Primitives";
import AboutCompanySection from "../components/AboutCompanySection";
import SurveyingServicesSection from "../components/SurveyingServicesSection";
import ProjectScopesSection from "../components/ProjectScopesSection";
import WhyGeoAxisSection from "../components/WhyGeoAxisSection";
import ContactFormSection from "../components/ContactFormSection";

const DELIVERABLE_ICONS = [FileCode2, FileText, Table2, MapPin];

const HERO_STATS: { value: number | null; text?: string; label: string }[] = [
  { value: CORE_SERVICES_CATALOG.length, label: "Survey services" },
  { value: DELIVERABLES.length, label: "Deliverable formats" },
  { value: null, text: "BLR", label: "Based in Hebbal, Bengaluru" },
];

export default function HomePage() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div className="bg-[#F6F5F2] text-[#14202B]">
      {/* 1. Portfolio-style hero: word-by-word headline + parallax photo card */}
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-hidden bg-[#F6F5F2] pt-[36px] sm:pt-[56px] lg:pt-[72px] pb-[28px] sm:pb-[40px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 survey-grid-bg opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
        />
        <div className="relative w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: EASE_SMOOTH }}
            className="inline-flex flex-wrap items-center gap-x-[10px] gap-y-[2px] rounded-full bg-white border border-[#E7E3DC] px-[14px] py-[7px] shadow-[0_1px_2px_rgba(20,32,43,0.04)] m-0"
          >
            <span aria-hidden="true" className="relative flex w-[8px] h-[8px]">
              <span className="absolute inset-0 rounded-full bg-[#E85D04] opacity-60 motion-safe:animate-ping" />
              <span className="relative w-[8px] h-[8px] rounded-full bg-[#E85D04]" />
            </span>
            <span className="text-[11.5px] sm:text-[12px] font-semibold tracking-[0.14em] text-[#14202B]">
              GEOAXIS SURVEYS
            </span>
            <span className="text-[11px] sm:text-[11.5px] font-medium tracking-[0.14em] text-[#6B7480]">
              LAND &amp; ENGINEERING SURVEYS · BENGALURU
            </span>
          </motion.p>

          <div className="mt-[22px] lg:mt-[28px] grid grid-cols-1 lg:grid-cols-12 gap-[24px] lg:gap-[40px] items-end">
            <h1
              id="hero-heading"
              className="lg:col-span-8 font-heading font-bold text-[#14202B] m-0 text-[clamp(2.9rem,8.2vw,7.25rem)] leading-[0.98] tracking-[-0.045em]"
            >
              <RevealWords text="YOUR LAND." className="block" delay={0.12} />
              <RevealWords text="OUR PRECISION." className="block" delay={0.3} accentWords={["PRECISION."]} />
            </h1>

            <div className="lg:col-span-4 flex flex-col gap-[20px] lg:pb-[14px]">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55, ease: EASE_SMOOTH }}
                className="type-lead text-[#4B5663] m-0"
              >
                Delivering precise land surveying, topographical mapping, contour surveys, layout marking and engineering survey solutions with reliable technology and professional expertise.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.68, ease: EASE_SMOOTH }}
                className="flex flex-col sm:flex-row gap-[12px]"
              >
                <ButtonLink
                  to="/contact"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto tracking-[0.06em]"
                >
                  <span>CONTACT US</span>
                  <ArrowRight
                    className="w-[16px] h-[16px] transition-transform duration-200 group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </ButtonLink>
                <ButtonLink
                  href={BRAND_INFO.phoneHref}
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto tracking-[0.06em]"
                  ariaLabel={`Call GeoAxis Surveys at ${BRAND_INFO.phoneDisplay}`}
                >
                  <Phone className="w-[16px] h-[16px]" aria-hidden="true" />
                  <span>CALL NOW</span>
                </ButtonLink>
              </motion.div>
            </div>
          </div>

          {/* Hero photograph card with parallax + floating stat cards */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.35, ease: EASE_SMOOTH }}
            className="relative mt-[32px] lg:mt-[44px]"
          >
            <ParallaxImage
              src={heroSurveyImg}
              alt="Professional land surveyor operating a Leica-style Total Station on a tripod at golden hour on a civil engineering site"
              eager
              strength={90}
              className="hk-card !rounded-[28px] lg:!rounded-[36px] w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
              imgClassName="object-[38%_center] sm:object-center"
            />

            <div className="relative sm:absolute sm:left-[20px] sm:right-[20px] sm:bottom-[20px] lg:left-[28px] lg:right-auto lg:bottom-[28px] mt-[14px] sm:mt-0 grid grid-cols-3 gap-[10px] sm:gap-[12px] lg:w-[560px]">
              {HERO_STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 + i * 0.1, ease: EASE_SMOOTH }}
                  className="rounded-[18px] sm:rounded-[20px] bg-white/92 backdrop-blur-[10px] border border-[#E7E3DC] shadow-[0_8px_24px_rgba(20,32,43,0.10)] px-[12px] py-[12px] sm:px-[18px] sm:py-[16px]"
                >
                  <p className="font-heading text-[24px] sm:text-[30px] font-bold tracking-[-0.03em] leading-none text-[#14202B] m-0">
                    {stat.value === null ? stat.text : <CountUp to={stat.value} />}
                  </p>
                  <p className="text-[10.5px] sm:text-[12px] font-medium text-[#6B7480] leading-[1.35] mt-[6px] mb-0">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services marquee */}
      <section aria-label="Surveying services we offer" className="hk-marquee-wrap bg-[#F6F5F2] py-[22px] sm:py-[28px] overflow-hidden border-y border-[#E7E3DC]">
        <div className="hk-marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex items-center list-none m-0 p-0 shrink-0">
              {CORE_SERVICES_CATALOG.map((svc) => (
                <li key={`${copy}-${svc.id}`} className="flex items-center shrink-0">
                  <span className="font-heading text-[20px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#14202B] whitespace-nowrap px-[22px] sm:px-[30px]">
                    {svc.name}
                  </span>
                  <span aria-hidden="true" className="w-[8px] h-[8px] rounded-full bg-[#E85D04] shrink-0" />
                </li>
              ))}
            </ul>
          ))}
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
        className="py-[72px] sm:py-[88px] lg:py-[104px] bg-[#EFEDE8] border-b border-[#E7E3DC]"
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
                  <div className="group h-full bg-white rounded-[22px] border border-[#E7E3DC] shadow-[0_1px_2px_rgba(20,32,43,0.04),0_8px_24px_rgba(20,32,43,0.06)] p-[24px] flex flex-col justify-between gap-[16px] hover:-translate-y-[4px] hover:border-[#E85D04]/55 hover:shadow-[0_2px_6px_rgba(20,32,43,0.05),0_22px_48px_rgba(20,32,43,0.12)] transition-[transform,border-color,box-shadow] duration-300">
                    <div className="flex flex-col gap-[12px]">
                      <div className="w-[42px] h-[42px] rounded-[14px] bg-[#F4F2EE] border border-[#E7E3DC] flex items-center justify-center text-[#C2470A] group-hover:bg-[#E85D04] group-hover:text-white transition-colors duration-200">
                        <Icon className="w-[20px] h-[20px]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#C2470A] m-0">
                          {item.formatTag}
                        </p>
                        <h3 className="font-heading text-[18px] font-semibold tracking-[-0.015em] leading-[1.3] text-[#14202B] mt-[6px] mb-0">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-[13px] text-[#4B5663] leading-[1.64] m-0">
                        {item.description}
                      </p>
                    </div>
                    <p className="text-[12px] text-[#6B7480] pt-[12px] border-t border-[#E7E3DC] m-0">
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
        className="py-[72px] sm:py-[88px] lg:py-[104px] bg-[#F6F5F2]"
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
                <div className="h-full bg-white rounded-[22px] border border-[#E7E3DC] shadow-[0_1px_2px_rgba(20,32,43,0.04),0_8px_24px_rgba(20,32,43,0.06)] p-[26px] flex flex-col justify-between gap-[18px] hover:border-[#E85D04]/45 transition-colors duration-250">
                  <div className="flex flex-col gap-[10px]">
                    <div className="flex items-center gap-[8px] text-[12px] font-semibold text-[#4B5663]">
                      <ShieldCheck className="w-[16px] h-[16px] text-[#C2470A]" aria-hidden="true" />
                      <span>{slot.statusLabel}</span>
                    </div>
                    <h3 className="font-heading text-[18px] font-semibold tracking-[-0.015em] leading-[1.3] text-[#14202B] m-0">
                      {slot.sector}
                    </h3>
                    <p className="text-[13px] text-[#4B5663] leading-[1.68] m-0">
                      {slot.placeholderGuidance}
                    </p>
                  </div>
                  <p className="text-[12px] text-[#6B7480] pt-[14px] border-t border-[#E7E3DC] m-0">
                    Scope category: <span className="text-[#14202B] font-medium">{slot.serviceType}</span>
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
