import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Compass, Crosshair, Layers, MessageSquareText, type LucideIcon } from "lucide-react";
import { WHY_GEOAXIS_ITEMS } from "../data/siteData";
import { EASE_SMOOTH, VIEWPORT_ONCE } from "./ui/Primitives";

const CARD_ICONS: LucideIcon[] = [Compass, Crosshair, Layers, MessageSquareText];

export default function WhyGeoAxisSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-labelledby="why-heading"
      className="relative py-[76px] sm:py-[92px] lg:py-[112px] bg-[#061522] border-b border-white/12 overflow-x-clip"
    >
      {/* Subtle Ambient Background Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 survey-grid-navy opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[180px] right-[-120px] w-[480px] h-[480px] rounded-full bg-[#E85D04]/[0.06] blur-[110px]"
      />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
        {/* Section Heading — Fade-in & Upward Reveal */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.54, ease: EASE_SMOOTH }}
          className="max-w-[780px] mb-[48px] lg:mb-[56px] flex flex-col gap-[12px]"
        >
          <p className="text-[12px] sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#E85D04] m-0">
            WHY GEOAXIS SURVEYS
          </p>
          <h2
            id="why-heading"
            className="font-editorial text-[30px] sm:text-[38px] lg:text-[44px] xl:text-[48px] font-bold text-white leading-[1.15] tracking-[-0.01em] uppercase m-0"
          >
            BUILT ON VERIFICATION, CLARITY, AND ACCOUNTABILITY
          </h2>
          <p className="text-[15px] sm:text-[16px] lg:text-[17px] text-[#C4D0DC] leading-[1.7] max-w-[660px] mt-[2px] mb-0">
            Practical surveying standards focused on giving project teams dependable coordinates and readable drawings.
          </p>
        </motion.div>

        {/* Responsive 2-Column Desktop / 1-Column Mobile Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] lg:gap-[28px]">
          {WHY_GEOAXIS_ITEMS.map((item, idx) => {
            const Icon = CARD_ICONS[idx % CARD_ICONS.length];
            const cardDelay = idx * 0.09;

            return (
              <motion.article
                key={item.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.56, delay: cardDelay, ease: EASE_SMOOTH }}
                className="group relative h-full rounded-[14px] bg-[#0D2235] border border-white/12 shadow-[0_14px_34px_rgba(0,0,0,0.36)] p-[28px] sm:p-[32px] lg:p-[36px] flex flex-col justify-between gap-[20px] overflow-hidden transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-[5px] hover:border-[#E85D04]/65 hover:shadow-[0_22px_48px_rgba(0,0,0,0.5),0_0_24px_rgba(232,93,4,0.12)]"
              >
                {/* Top Subtle Orange Accent Seam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#E85D04] via-[#E85D04]/40 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="flex flex-col gap-[20px]">
                  {/* Header Row: Animated Number Label + Accent Line & Icon */}
                  <div className="flex items-center justify-between gap-[16px]">
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.84 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.44,
                        delay: cardDelay + 0.1,
                        ease: EASE_SMOOTH,
                      }}
                      className="flex items-center gap-[12px]"
                    >
                      <span className="font-sans text-[14px] sm:text-[15px] font-bold tracking-[0.16em] text-[#E85D04] group-hover:text-[#FF7A1A] transition-colors duration-200 tabular-nums">
                        {item.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="block h-[2px] w-[32px] group-hover:w-[48px] bg-gradient-to-r from-[#E85D04] to-[#E85D04]/25 transition-[width] duration-300"
                      />
                    </motion.div>

                    <div
                      aria-hidden="true"
                      className="w-[42px] h-[42px] rounded-[10px] bg-[#102B42] border border-white/12 flex items-center justify-center text-[#E85D04] shrink-0 transition-[background-color,color,border-color] duration-250 group-hover:bg-[#E85D04] group-hover:text-white group-hover:border-[#FF7A1A]"
                    >
                      <Icon className="w-[19px] h-[19px]" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-col gap-[10px]">
                    <h3 className="font-editorial text-[22px] lg:text-[24px] font-semibold text-white leading-[1.28] m-0">
                      {item.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] text-[#C4D0DC] leading-[1.72] m-0">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
