import React from "react";
import { ArrowRight, Check, FileCheck2 } from "lucide-react";
import { LEICA_EQUIPMENT_INFO } from "../data/siteData";
import {
  ButtonLink,
  CinematicPageHero,
  MotionReveal,
  SectionHeading,
} from "../components/ui/Primitives";
import { LeicaTotalStationIllustration } from "../components/SurveyIllustrations";
import imgEquipmentHero from "../assets/images/about_total_station_fieldwork_1795795223126.jpg";

const FIELD_PROTOCOL_CARDS = [
  {
    step: "01",
    title: "Pre-Deployment Instrument Check",
    description:
      "Verify tripod stability, optical plummet alignment, tribrach leveling bubbles, prism constant settings, and battery charge prior to site dispatch.",
  },
  {
    step: "02",
    title: "Backsight Orientation & Check",
    description:
      "Establish station coordinates and verify backsight horizontal/vertical closures before beginning detailed topographic or layout stakeout observations.",
  },
  {
    step: "03",
    title: "Structured Point Coding",
    description:
      "Assign consistent point identifiers and feature codes during field collection so CAD drafting and RL table generation remain traceable.",
  },
  {
    step: "04",
    title: "Coordinate Export & Verification",
    description:
      "Download raw observations directly from onboard memory to CAD drafting workflows, checking closure tolerances and datum benchmarks.",
  },
];

export default function EquipmentPage() {
  return (
    <div className="bg-transparent text-[#F5EFE9]">
      {/* Cinematic Dark Page Hero */}
      <CinematicPageHero
        eyebrow="SURVEYING INSTRUMENTATION"
        title={`${LEICA_EQUIPMENT_INFO.model} & Digital Field-to-CAD Stack`}
        description="Dependable land surveying starts with well-maintained optical instrumentation paired with disciplined station checks and organized digital processing."
        backgroundImage={imgEquipmentHero}
        backgroundAlt="Surveyor operating a Leica Total Station on a tripod at a civil development site"
      />

      {/* Primary Leica TS03 R500 Spotlight */}
      <section className="py-[72px] sm:py-[88px] lg:py-[100px] bg-transparent border-b border-white/[0.11]">
        <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[36px] lg:gap-[48px] xl:gap-[56px] items-start">
            <MotionReveal className="lg:col-span-6">
              <LeicaTotalStationIllustration />
            </MotionReveal>

            <MotionReveal delay={0.08} className="lg:col-span-6 flex flex-col gap-[20px]">
              <SectionHeading
                eyebrow={LEICA_EQUIPMENT_INFO.category}
                title={LEICA_EQUIPMENT_INFO.model}
                description={LEICA_EQUIPMENT_INFO.overview}
              />

              <ul className="flex flex-col gap-[12px] list-none p-0 m-0">
                {LEICA_EQUIPMENT_INFO.workflowCapabilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-[10px] text-[14px] text-[#C9BEB4] leading-[1.68]"
                  >
                    <Check
                      className="w-[16px] h-[16px] text-[#FF8A3D] shrink-0 mt-[4px]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-[8px]">
                <ButtonLink to="/contact?service=total-station-survey" variant="primary" size="md">
                  Book a Total Station Survey
                  <ArrowRight className="w-[16px] h-[16px]" aria-hidden="true" />
                </ButtonLink>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Official Reference Datasheet Placeholder Table (Zero Invented Specs) */}
      <section className="py-[72px] sm:py-[88px] lg:py-[100px] bg-white/[0.02] border-b border-white/[0.11]">
        <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
          <MotionReveal>
            <div className="mb-[32px]">
              <SectionHeading
                eyebrow="Specification Reference"
                title="Leica TS03 R500 Reference Summary"
                description="In accordance with technical documentation standards, exact numeric accuracy and EDM range figures are cited strictly from official Leica Geosystems datasheets and active calibration certificates."
              />
            </div>

            <div className="bg-white/[0.05] backdrop-blur-xl rounded-[22px] border border-white/[0.11] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)]">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[14px]">
                  <thead className="bg-white/[0.06] text-[#F5EFE9] border-b border-white/[0.11]">
                    <tr>
                      <th className="py-[14px] px-[20px] font-semibold">Parameter</th>
                      <th className="py-[14px] px-[20px] font-semibold">Documentation Reference</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {LEICA_EQUIPMENT_INFO.datasheetRows.map((row) => (
                      <tr key={row.parameter} className="hover:bg-white/[0.03] transition-colors">
                        <td className="py-[14px] px-[20px] font-semibold text-[#F5EFE9]">
                          {row.parameter}
                        </td>
                        <td className="py-[14px] px-[20px] text-[#C9BEB4]">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-[20px] py-[14px] bg-white/[0.02] border-t border-white/[0.11] flex items-center gap-[10px] text-[13px] text-[#C9BEB4]">
                <FileCheck2 className="w-[16px] h-[16px] text-[#FF8A3D] shrink-0" aria-hidden="true" />
                <span>
                  Need instrument calibration documentation for an institutional or tender submission? Request it alongside your quotation.
                </span>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Field Verification Protocol */}
      <section className="py-[72px] sm:py-[88px] lg:py-[100px] bg-transparent">
        <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
          <MotionReveal>
            <div className="mb-[44px]">
              <SectionHeading
                eyebrow="Operational Discipline"
                title="Field Setup & Data Verification Protocol"
                description="Hardware accuracy only translates to reliable drawings when backed by consistent setup checks on site."
              />
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {FIELD_PROTOCOL_CARDS.map((card, idx) => (
              <MotionReveal key={card.step} delay={idx * 0.05}>
                <div className="h-full p-[24px] rounded-[22px] bg-white/[0.05] backdrop-blur-xl border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] flex flex-col gap-[10px] hover:-translate-y-[3px] hover:border-[#E85D04]/55 transition-[transform,border-color] duration-250">
                  <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FF8A3D] tabular-nums">
                    Step {card.step}
                  </span>
                  <h3 className="font-heading text-[18px] font-semibold tracking-[-0.015em] leading-[1.3] text-[#F5EFE9] m-0">
                    {card.title}
                  </h3>
                  <p className="text-[13px] text-[#C9BEB4] leading-[1.68] m-0">
                    {card.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
