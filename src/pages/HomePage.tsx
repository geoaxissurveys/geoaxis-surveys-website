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
  Crosshair,
  Map as MapIcon,
  Satellite,
  Drone,
  Ruler,
  Compass,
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

const ORBIT_BADGES = [
  { Icon: Crosshair, angle: 20, tone: "bg-[#E85D04]/20 border-[#FF8A3D]/45 text-[#FFB27A] shadow-[0_0_26px_rgba(232,93,4,0.55)]" },
  { Icon: Satellite, angle: 140, tone: "bg-white/[0.06] border-white/15 text-[#F5EFE9] shadow-[0_0_22px_rgba(255,255,255,0.12)]" },
  { Icon: Drone, angle: 260, tone: "bg-[#E85D04]/20 border-[#FF8A3D]/45 text-[#FFB27A] shadow-[0_0_26px_rgba(232,93,4,0.55)]" },
];

const FLOAT_BADGES = [
  { Icon: MapIcon, pos: "left-[10%] top-[30%]", delay: "0s" },
  { Icon: Ruler, pos: "right-[8%] top-[44%]", delay: "1.4s" },
  { Icon: Compass, pos: "left-[24%] bottom-[8%]", delay: "2.6s" },
];

export default function HomePage() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div className="text-[#F5EFE9]">
      {/* 1. Dark-glass portfolio hero: intro line, word-by-word headline, orbiting photo */}
      <section
        aria-labelledby="hero-heading"
        className="relative overflow-x-clip pt-[36px] sm:pt-[56px] lg:pt-[64px] pb-[56px] sm:pb-[72px] lg:pb-[88px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 survey-grid-bg opacity-50 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-120px] right-[-180px] w-[900px] h-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(232,93,4,0.34),rgba(232,93,4,0.10)_55%,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-260px] left-[-220px] w-[700px] h-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(190,70,10,0.18),transparent)]"
        />

        <div className="relative w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[32px] items-center">
            {/* Left column: copy */}
            <div className="lg:col-span-7 flex flex-col min-w-0">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: EASE_SMOOTH }}
                className="inline-flex max-w-full w-fit items-center gap-[10px] rounded-full bg-white/[0.04] backdrop-blur-xl border border-white/[0.12] px-[14px] py-[7px] m-0"
              >
                <span aria-hidden="true" className="relative flex w-[8px] h-[8px] shrink-0">
                  <span className="absolute inset-0 rounded-full bg-[#E85D04] opacity-60 motion-safe:animate-ping" />
                  <span className="relative w-[8px] h-[8px] rounded-full bg-[#FF7A1A]" />
                </span>
                <span className="text-[10.5px] sm:text-[11.5px] font-medium tracking-[0.08em] sm:tracking-[0.14em] text-[#C9BEB4] whitespace-nowrap overflow-hidden text-ellipsis">
                  LAND &amp; ENGINEERING SURVEYS · BENGALURU
                </span>
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_SMOOTH }}
                className="mt-[26px] mb-0 font-heading text-[18px] sm:text-[22px] font-semibold tracking-[-0.01em] text-[#E9E0D7]"
              >
                Hey, we are <span className="text-[#FF7A1A]">GeoAxis Surveys</span>
              </motion.p>

              <h1
                id="hero-heading"
                className="mt-[10px] font-heading font-bold text-white m-0 text-[clamp(2.6rem,5.1vw,4.9rem)] leading-[1.02] tracking-[-0.04em]"
              >
                <RevealWords text="YOUR LAND." className="block" delay={0.14} />
                <RevealWords text="OUR PRECISION." className="block" delay={0.3} accentWords={["PRECISION."]} />
              </h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55, ease: EASE_SMOOTH }}
                className="type-lead text-[#C9BEB4] mt-[20px] mb-0 max-w-[560px]"
              >
                Delivering precise land surveying, topographical mapping, contour surveys, layout marking and engineering survey solutions with reliable technology and professional expertise.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.68, ease: EASE_SMOOTH }}
                className="mt-[28px] flex items-center gap-[12px]"
              >
                <ButtonLink to="/contact" variant="primary" size="lg" className="tracking-[0.06em]">
                  <span>CONTACT US</span>
                  <ArrowRight
                    className="w-[16px] h-[16px] transition-transform duration-200 group-hover:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </ButtonLink>
                <a
                  href={BRAND_INFO.phoneHref}
                  aria-label={`Call GeoAxis Surveys at ${BRAND_INFO.phoneDisplay}`}
                  title={`Call ${BRAND_INFO.phoneDisplay}`}
                  className="inline-flex items-center justify-center w-[48px] h-[48px] shrink-0 rounded-full border border-white/20 bg-white/[0.05] backdrop-blur-xl text-white hover:border-[#FF8A3D] hover:text-[#FF8A3D] hover:-translate-y-[2px] transition-[transform,border-color,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
                >
                  <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>
                <span className="hidden sm:inline text-[13px] text-[#A89B90]">
                  or call <a href={BRAND_INFO.phoneHref} className="text-[#E9E0D7] hover:text-[#FF8A3D] no-underline">{BRAND_INFO.phoneDisplay}</a>
                </span>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.8, ease: EASE_SMOOTH }}
                aria-hidden="true"
                className="mt-[36px] h-px w-full max-w-[520px] origin-left bg-gradient-to-r from-white/25 via-white/10 to-transparent"
              />

              {/* Glass stat card (real figures only) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.9, ease: EASE_SMOOTH }}
                className="hk-glass mt-[28px] w-full max-w-[520px] !rounded-[24px] p-[18px] sm:p-[22px]"
              >
                <div className="grid grid-cols-3 divide-x divide-white/10">
                  {HERO_STATS.map((stat) => (
                    <div key={stat.label} className="px-[10px] sm:px-[16px] first:pl-0 last:pr-0 min-w-0">
                      <p className="font-heading text-[26px] sm:text-[32px] font-bold tracking-[-0.03em] leading-none text-white m-0">
                        {stat.value === null ? stat.text : <CountUp to={stat.value} />}
                      </p>
                      <p className="text-[11px] sm:text-[12px] font-medium text-[#A89B90] leading-[1.35] mt-[8px] mb-0">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right column: surveyor photo inside orbit rings with floating survey badges */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.25, ease: EASE_SMOOTH }}
              className="lg:col-span-5 relative w-[86%] sm:w-full max-w-[540px] mx-auto aspect-square"
            >
              <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-[radial-gradient(closest-side,rgba(232,93,4,0.42),transparent)] blur-[30px]" />
              <div aria-hidden="true" className="absolute inset-0 rounded-full border border-white/[0.08]" />
              <div aria-hidden="true" className="absolute inset-[9%] rounded-full border border-dashed border-white/[0.12]" />
              <div aria-hidden="true" className="absolute inset-[18%] rounded-full border border-[#FF8A3D]/25" />

              <div className="absolute inset-[22%] rounded-full p-[3px] bg-gradient-to-br from-[#FF8A3D] via-[#E85D04]/40 to-white/10 shadow-[0_0_60px_rgba(232,93,4,0.45)]">
                <ParallaxImage
                  src={heroSurveyImg}
                  alt="Professional land surveyor operating a Leica-style Total Station on a tripod at golden hour on a civil engineering site"
                  eager
                  strength={40}
                  className="w-full h-full rounded-full"
                  imgClassName="object-[38%_center]"
                />
              </div>

              {/* Outer orbit: badges travel around the ring and stay upright */}
              <div aria-hidden="true" className="absolute inset-0 hk-orbit">
                {ORBIT_BADGES.map(({ Icon, angle, tone }) => (
                  <div key={angle} className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
                    <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                      <div style={{ transform: `rotate(${-angle}deg)` }}>
                        <div className="hk-orbit hk-orbit-rev">
                          <span className={`flex items-center justify-center w-[44px] h-[44px] rounded-[14px] border backdrop-blur-xl ${tone}`}>
                            <Icon className="w-[20px] h-[20px]" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Floating badges on the inner ring */}
              {FLOAT_BADGES.map(({ Icon, pos, delay }) => (
                <span
                  key={pos}
                  aria-hidden="true"
                  className={`absolute ${pos} hk-float flex items-center justify-center w-[40px] h-[40px] rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-xl text-[#FFB27A] shadow-[0_0_24px_rgba(232,93,4,0.35)]`}
                  style={{ animationDelay: delay }}
                >
                  <Icon className="w-[18px] h-[18px]" />
                </span>
              ))}

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1, ease: EASE_SMOOTH }}
                className="hk-glass absolute right-[2%] bottom-[6%] !rounded-[18px] px-[14px] py-[10px] flex items-center gap-[10px]"
              >
                <span className="flex items-center justify-center w-[30px] h-[30px] rounded-full bg-[#E85D04]/20 text-[#FF8A3D]">
                  <MapPin className="w-[15px] h-[15px]" aria-hidden="true" />
                </span>
                <span className="text-[12px] leading-[1.3] text-[#E9E0D7] font-medium">
                  Hebbal, Bengaluru
                  <span className="block text-[11px] text-[#A89B90] font-normal">Karnataka, India</span>
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services marquee */}
      <section aria-label="Surveying services we offer" className="hk-marquee-wrap bg-transparent py-[22px] sm:py-[28px] overflow-hidden border-y border-white/[0.11]">
        <div className="hk-marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex items-center list-none m-0 p-0 shrink-0">
              {CORE_SERVICES_CATALOG.map((svc) => (
                <li key={`${copy}-${svc.id}`} className="flex items-center shrink-0">
                  <span className="font-heading text-[20px] sm:text-[26px] font-semibold tracking-[-0.02em] text-[#F5EFE9] whitespace-nowrap px-[22px] sm:px-[30px]">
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
        className="py-[72px] sm:py-[88px] lg:py-[104px] bg-white/[0.02] border-b border-white/[0.11]"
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
                  <div className="group h-full bg-white/[0.05] backdrop-blur-xl rounded-[22px] border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] p-[24px] flex flex-col justify-between gap-[16px] hover:-translate-y-[4px] hover:border-[#E85D04]/55 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_56px_rgba(0,0,0,0.5),0_0_0_1px_rgba(232,93,4,0.18)] transition-[transform,border-color,box-shadow] duration-300">
                    <div className="flex flex-col gap-[12px]">
                      <div className="w-[42px] h-[42px] rounded-[14px] bg-white/[0.06] border border-white/[0.11] flex items-center justify-center text-[#FF8A3D] group-hover:bg-[#E85D04] group-hover:text-white transition-colors duration-200">
                        <Icon className="w-[20px] h-[20px]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#FF8A3D] m-0">
                          {item.formatTag}
                        </p>
                        <h3 className="font-heading text-[18px] font-semibold tracking-[-0.015em] leading-[1.3] text-[#F5EFE9] mt-[6px] mb-0">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-[13px] text-[#C9BEB4] leading-[1.64] m-0">
                        {item.description}
                      </p>
                    </div>
                    <p className="text-[12px] text-[#A89B90] pt-[12px] border-t border-white/[0.11] m-0">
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
        className="py-[72px] sm:py-[88px] lg:py-[104px] bg-transparent"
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
                <div className="h-full bg-white/[0.05] backdrop-blur-xl rounded-[22px] border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] p-[26px] flex flex-col justify-between gap-[18px] hover:border-[#E85D04]/45 transition-colors duration-250">
                  <div className="flex flex-col gap-[10px]">
                    <div className="flex items-center gap-[8px] text-[12px] font-semibold text-[#C9BEB4]">
                      <ShieldCheck className="w-[16px] h-[16px] text-[#FF8A3D]" aria-hidden="true" />
                      <span>{slot.statusLabel}</span>
                    </div>
                    <h3 className="font-heading text-[18px] font-semibold tracking-[-0.015em] leading-[1.3] text-[#F5EFE9] m-0">
                      {slot.sector}
                    </h3>
                    <p className="text-[13px] text-[#C9BEB4] leading-[1.68] m-0">
                      {slot.placeholderGuidance}
                    </p>
                  </div>
                  <p className="text-[12px] text-[#A89B90] pt-[14px] border-t border-white/[0.11] m-0">
                    Scope category: <span className="text-[#F5EFE9] font-medium">{slot.serviceType}</span>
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
