import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { BRAND_INFO, WHY_GEOAXIS_ITEMS, DELIVERABLES } from "../data/siteData";
import {
  ButtonLink,
  CinematicPageHero,
  MotionReveal,
  SectionHeading,
} from "../components/ui/Primitives";
import AboutCompanySection from "../components/AboutCompanySection";
import aboutHeroBg from "../assets/images/hero_total_station_survey_1795714258398.jpg";

const QUALITY_WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Scope & Drawing Review",
    detail:
      "Review site location, client sketches or architectural CAD drawings, access requirements, and required vertical datum before field mobilization.",
  },
  {
    step: "02",
    title: "Benchmark & Control Establishment",
    detail:
      "Set up primary instrument stations and Temporary Benchmarks (TBM) placed safely clear of active construction or traffic disturbance.",
  },
  {
    step: "03",
    title: "Field Data Capture & Check Shots",
    detail:
      "Execute structured observations using Leica TS03 R500 hardware with backsight verification and independent check points.",
  },
  {
    step: "04",
    title: "CAD Drafting & Quality Handover",
    detail:
      "Process coordinates into clean layered AutoCAD drawings, scaled PDFs, and CSV/Excel RL tables reviewed prior to release.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-transparent text-[#F5EFE9]">
      {/* Cinematic Dark Page Hero */}
      <CinematicPageHero
        eyebrow={`ABOUT ${BRAND_INFO.name.toUpperCase()}`}
        title="Precision Land Surveying Built on Engineering Transparency"
        description={`${BRAND_INFO.name} is a ${BRAND_INFO.industry.toLowerCase()} practice focused on dependable site measurements, disciplined field checking, and clean CAD deliverables for construction and land development teams.`}
        backgroundImage={aboutHeroBg}
        backgroundAlt="Surveyor operating Total Station instrumentation on an open engineering survey site"
      />

      {/* Core About Two-Column Composition (Dark Navy + Overlapping Fieldwork Photographs) */}
      <AboutCompanySection showCta={false} />

      {/* Practice Overview & Corporate Profile Details */}
      <section className="py-[72px] sm:py-[88px] lg:py-[100px] bg-transparent border-b border-white/[0.11]">
        <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[36px] lg:gap-[48px] xl:gap-[56px] items-start">
            <MotionReveal className="lg:col-span-7 flex flex-col gap-[18px]">
              <SectionHeading
                eyebrow="Who We Serve"
                title="Supporting Architects, Civil Engineers, Builders, and Landowners"
              />
              <p className="text-[15px] text-[#C9BEB4] leading-[1.72] m-0">
                Design errors and construction rework often begin with incomplete ground information. {BRAND_INFO.name} bridges the gap between raw site terrain and engineering documentation by collecting accurate horizontal coordinates and vertical Reduced Levels (RL) that project stakeholders can rely on from concept through handover.
              </p>
              <p className="text-[15px] text-[#C9BEB4] leading-[1.72] m-0">
                Whether demarcating a residential or industrial plot boundary, generating elevation contours for grading, or staking out multi-storey building column centerlines, we apply consistent quality controls at every station setup.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] list-none p-0 mt-[8px] mb-0">
                {[
                  "Architects & Master Planners",
                  "Structural & Civil Consultants",
                  "Real Estate Developers",
                  "Industrial & Warehouse Builders",
                  "Infrastructure Contractors",
                  "Private & Institutional Landowners",
                ].map((clientType) => (
                  <li
                    key={clientType}
                    className="flex items-center gap-[10px] text-[14px] font-medium text-[#F5EFE9]"
                  >
                    <Check className="w-[16px] h-[16px] text-[#FF8A3D] shrink-0" aria-hidden="true" />
                    <span>{clientType}</span>
                  </li>
                ))}
              </ul>
            </MotionReveal>

            <MotionReveal delay={0.1} className="lg:col-span-5">
              <aside className="bg-white/[0.05] backdrop-blur-xl rounded-[22px] border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] p-[28px] flex flex-col gap-[16px]">
                <h2 className="type-subsection-title text-[#F5EFE9] m-0">
                  Corporate Profile Details
                </h2>
                <dl className="flex flex-col gap-[12px] m-0 text-[13px]">
                  <div className="pb-[12px] border-b border-white/[0.11]">
                    <dt className="text-[#A89B90]">Organization</dt>
                    <dd className="text-[#F5EFE9] font-semibold m-0 mt-[2px]">{BRAND_INFO.name}</dd>
                  </div>
                  <div className="pb-[12px] border-b border-white/[0.11]">
                    <dt className="text-[#A89B90]">Website</dt>
                    <dd className="text-[#FF8A3D] font-semibold m-0 mt-[2px]">{BRAND_INFO.domain}</dd>
                  </div>
                  <div className="pb-[12px] border-b border-white/[0.11]">
                    <dt className="text-[#A89B90]">Primary Instrument</dt>
                    <dd className="text-[#F5EFE9] font-semibold m-0 mt-[2px]">Leica TS03 R500 Total Station</dd>
                  </div>
                  <div className="pb-[12px] border-b border-white/[0.11]">
                    <dt className="text-[#A89B90]">Registered Office Address</dt>
                    <dd className="text-[#F5EFE9] font-semibold m-0 mt-[2px]">{BRAND_INFO.officeAddress}</dd>
                  </div>
                  <div>
                    <dt className="text-[#A89B90]">Service Coverage</dt>
                    <dd className="text-[#C9BEB4] m-0 mt-[2px]">{BRAND_INFO.serviceRegionPlaceholder}</dd>
                  </div>
                </dl>
              </aside>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Quality Workflow */}
      <section
        id="methodology"
        className="scroll-mt-[84px] py-[72px] sm:py-[88px] lg:py-[100px] bg-white/[0.02] border-b border-white/[0.11]"
      >
        <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
          <MotionReveal>
            <div className="mb-[48px]">
              <SectionHeading
                eyebrow="Field-to-CAD Process"
                title="How Every Survey Engagement Is Executed"
                description="A four-stage quality sequence designed to eliminate ambiguity between field measurements and final engineering drawings."
              />
            </div>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {QUALITY_WORKFLOW_STEPS.map((item, idx) => (
              <MotionReveal key={item.step} delay={idx * 0.06}>
                <div className="h-full bg-white/[0.05] backdrop-blur-xl rounded-[22px] border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] p-[24px] flex flex-col gap-[10px] hover:-translate-y-[3px] hover:border-[#E85D04]/55 transition-[transform,border-color] duration-250">
                  <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FF8A3D] tabular-nums">
                    Stage {item.step}
                  </span>
                  <h3 className="font-heading text-[18px] font-semibold tracking-[-0.015em] leading-[1.3] text-[#F5EFE9] m-0">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#C9BEB4] leading-[1.68] m-0">
                    {item.detail}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Principles & Deliverables */}
      <section className="py-[72px] sm:py-[88px] lg:py-[100px] bg-transparent">
        <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] lg:gap-[48px] items-start">
            <MotionReveal className="lg:col-span-6 flex flex-col gap-[20px]">
              <SectionHeading
                eyebrow="Engineering Values"
                title="Why Project Teams Work With GeoAxis"
              />
              <div className="flex flex-col gap-[16px]">
                {WHY_GEOAXIS_ITEMS.map((item) => (
                  <div
                    key={item.number}
                    className="p-[22px] rounded-[18px] bg-white/[0.05] backdrop-blur-xl border border-white/[0.11] hover:border-[#E85D04]/45 transition-colors duration-200"
                  >
                    <h3 className="font-heading text-[18px] font-semibold tracking-[-0.015em] leading-[1.3] text-[#F5EFE9] m-0">
                      <span className="text-[#FF8A3D] mr-[6px] tabular-nums">{item.number}.</span>
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] font-normal text-[#C9BEB4] leading-[1.65] mt-[8px] mb-0">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08} className="lg:col-span-6 flex flex-col gap-[20px]">
              <SectionHeading
                eyebrow="Standard Outputs"
                title="Consistent Technical Deliverables"
              />
              <div className="flex flex-col gap-[16px]">
                {DELIVERABLES.map((item) => (
                  <div
                    key={item.id}
                    className="p-[22px] rounded-[18px] bg-white/[0.05] backdrop-blur-xl border border-white/[0.11] hover:border-[#E85D04]/45 transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between gap-[12px]">
                      <h3 className="font-heading text-[18px] font-semibold tracking-[-0.015em] leading-[1.3] text-[#F5EFE9] m-0">
                        {item.title}
                      </h3>
                      <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#FF8A3D] shrink-0">
                        {item.formatTag}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#C9BEB4] leading-[1.65] mt-[8px] mb-0">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-[12px]">
                <ButtonLink to="/contact" variant="primary" size="lg">
                  Schedule a Consultation
                  <ArrowRight className="w-[16px] h-[16px]" aria-hidden="true" />
                </ButtonLink>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
