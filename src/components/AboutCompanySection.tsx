import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Crosshair, Compass, Layers } from "lucide-react";
import aboutMainImg from "../assets/images/about_total_station_fieldwork_1795795223126.jpg";
import aboutSecondaryImg from "../assets/images/about_site_measurement_1795795223946.jpg";
import { EASE_SMOOTH, VIEWPORT_ONCE } from "./ui/Primitives";

const ABOUT_HIGHLIGHTS = [
  {
    icon: Crosshair,
    title: "Precision & Accuracy",
    description: "Reliable field measurements and carefully verified survey data.",
  },
  {
    icon: Compass,
    title: "Modern Survey Technology",
    description: "Professional surveying equipment and systematic field workflows.",
  },
  {
    icon: Layers,
    title: "Complete Survey Solutions",
    description: "From initial land surveys to construction layout and as-built documentation.",
  },
];

interface AboutCompanySectionProps {
  showCta?: boolean;
}

export default function AboutCompanySection({ showCta = true }: AboutCompanySectionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-labelledby="about-company-heading"
      className="py-[76px] sm:py-[92px] lg:py-[110px] bg-[#0A1B2A] border-b border-white/12 overflow-x-clip"
    >
      <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-[48px] md:gap-[36px] lg:gap-[56px] xl:gap-[72px] items-center">
          {/* LEFT SIDE — Company Introduction, Staggered Text Reveals, Highlights & CTA */}
          <div className="md:col-span-6 flex flex-col gap-[20px] min-w-0">
            {/* 1. Eyebrow */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.48, delay: 0.04, ease: EASE_SMOOTH }}
              className="text-[12px] sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#E85D04] m-0"
            >
              ABOUT GEOAXIS SURVEYS
            </motion.p>

            {/* 2. Line-by-Line Main Heading */}
            <h2
              id="about-company-heading"
              className="font-editorial text-[32px] sm:text-[36px] md:text-[34px] lg:text-[42px] xl:text-[46px] font-bold text-white leading-[1.15] tracking-[-0.01em] m-0"
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: "100%" }}
                  whileInView={{ opacity: 1, y: "0%" }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.62, delay: 0.1, ease: EASE_SMOOTH }}
                >
                  YOUR TRUSTED PARTNER IN
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: "100%" }}
                  whileInView={{ opacity: 1, y: "0%" }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.62, delay: 0.2, ease: EASE_SMOOTH }}
                >
                  LAND &amp; ENGINEERING SURVEYS
                </motion.span>
              </span>
            </h2>

            {/* 3. Sequential Staggered Description Paragraphs */}
            <div className="flex flex-col gap-[14px]">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.52, delay: 0.28, ease: EASE_SMOOTH }}
                className="text-[15px] sm:text-[16px] text-white/95 font-medium leading-[1.7] m-0"
              >
                GeoAxis Surveys is a professional land surveying service provider focused on delivering accurate, reliable and practical surveying solutions for land development, construction and civil engineering projects.
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.52, delay: 0.38, ease: EASE_SMOOTH }}
                className="text-[14px] sm:text-[15px] text-[#C4D0DC] leading-[1.72] m-0"
              >
                With hands-on field experience and modern surveying technology, we provide topographical surveys, total station surveys, contour mapping, boundary surveys, layout and building marking, elevation surveys and as-built surveys.
              </motion.p>
            </div>

            {/* 4. Three Compact Highlights with Scale/Fade Icons + Staggered Text */}
            <ul className="flex flex-col gap-[16px] list-none p-0 pt-[6px] m-0">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                const iconDelay = 0.44 + idx * 0.1;
                const textDelay = iconDelay + 0.05;

                return (
                  <li key={item.title} className="flex items-start gap-[14px]">
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{ duration: 0.4, delay: iconDelay, ease: EASE_SMOOTH }}
                      className="w-[42px] h-[42px] rounded-[10px] bg-[#0D2235] border border-white/12 shadow-[0_6px_18px_rgba(0,0,0,0.3)] flex items-center justify-center text-[#E85D04] shrink-0 mt-[2px]"
                    >
                      <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                    </motion.div>

                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{ duration: 0.42, delay: textDelay, ease: EASE_SMOOTH }}
                      className="flex flex-col gap-[2px]"
                    >
                      <h3 className="font-sans text-[15px] font-semibold text-white m-0">
                        {item.title}
                      </h3>
                      <p className="text-[13px] sm:text-[14px] text-[#C4D0DC] leading-[1.58] m-0">
                        {item.description}
                      </p>
                    </motion.div>
                  </li>
                );
              })}
            </ul>

            {/* 5. CTA Button */}
            {showCta && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: 0.68, ease: EASE_SMOOTH }}
                className="pt-[10px]"
              >
                <Link
                  to="/about"
                  className="group inline-flex items-center justify-center gap-[10px] w-full sm:w-auto px-[26px] py-[13px] min-h-[48px] rounded-[8px] bg-[#E85D04] text-white text-[13px] font-semibold tracking-[0.08em] uppercase no-underline shadow-[0_8px_24px_rgba(232,93,4,0.28)] hover:bg-[#FF7A1A] hover:-translate-y-[2px] hover:shadow-[0_12px_28px_rgba(232,93,4,0.38)] active:translate-y-0 transition-[background-color,transform,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A] whitespace-nowrap"
                >
                  <span>KNOW MORE ABOUT US</span>
                  <ArrowRight
                    className="w-[16px] h-[16px] transition-transform duration-200 group-hover:translate-x-[4px]"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
            )}
          </div>

          {/* RIGHT SIDE — Overlapping Surveying Photographs Composition */}
          <div className="md:col-span-6 relative min-w-0">
            <div className="relative w-full">
              {/* Primary Photograph — Fade & Scale Reveal */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 22, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.7, delay: 0.16, ease: EASE_SMOOTH }}
                className="w-[88%] sm:w-[86%] lg:w-[85%] ml-auto rounded-[14px] overflow-hidden bg-[#0D2235] shadow-[0_22px_52px_rgba(0,0,0,0.52)] border border-white/14"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={aboutMainImg}
                    alt="Professional land surveyor operating a Leica Total Station on a tripod at a civil development site"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.04]"
                  />
                </div>
              </motion.div>

              {/* Secondary Overlapping Photograph — Staggered Entrance */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.65, delay: 0.36, ease: EASE_SMOOTH }}
                className="relative z-10 w-[60%] sm:w-[54%] -mt-[22%] sm:-mt-[24%] rounded-[14px] overflow-hidden bg-[#0D2235] border-[5px] sm:border-[6px] border-[#0A1B2A] ring-1 ring-white/15 shadow-[0_24px_56px_rgba(0,0,0,0.62)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={aboutSecondaryImg}
                    alt="Land surveyor taking field prism measurements and verifying boundary grid coordinates on site"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.05]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
