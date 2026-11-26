import React from "react";
import { ArrowRight, Check } from "lucide-react";
import { BRAND_INFO, WHY_GEOAXIS_ITEMS, DELIVERABLES } from "../data/siteData";
import { ButtonLink, SectionHeading, MotionReveal } from "../components/ui/Primitives";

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
    <div>
      {/* Page Hero */}
      <section className="bg-[var(--primary)] text-[var(--bg)] py-[64px] lg:py-[80px] survey-grid-navy">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="max-w-[760px]">
            <p className="text-[13px] font-semibold text-[var(--color-6)] mb-[10px]">
              About {BRAND_INFO.name}
            </p>
            <h1 className="font-editorial text-[36px] sm:text-[44px] font-bold text-[var(--bg)] leading-[1.15] m-0">
              Precision Land Surveying Built on Engineering Transparency
            </h1>
            <p className="text-[16px] text-[var(--bg-alt)]/85 leading-[1.65] mt-[16px] mb-0">
              {BRAND_INFO.name} is a {BRAND_INFO.industry.toLowerCase()} practice focused on dependable site measurements, disciplined field checking, and clean CAD deliverables for construction and land development teams.
            </p>
          </div>
        </div>
      </section>

      {/* Practice Overview */}
      <section className="py-[64px] lg:py-[80px] bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[48px] items-start">
            <div className="lg:col-span-7 flex flex-col gap-[16px]">
              <SectionHeading
                eyebrow="Who We Serve"
                title="Supporting Architects, Civil Engineers, Builders, and Landowners"
              />
              <p className="text-[14px] text-[var(--text-muted)] leading-[1.7] m-0">
                Design errors and construction rework often begin with incomplete ground information. {BRAND_INFO.name} bridges the gap between raw site terrain and engineering documentation by collecting accurate horizontal coordinates and vertical Reduced Levels (RL) that project stakeholders can rely on from concept through handover.
              </p>
              <p className="text-[14px] text-[var(--text-muted)] leading-[1.7] m-0">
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
                    className="flex items-center gap-[8px] text-[14px] font-medium text-[var(--primary)]"
                  >
                    <Check className="w-[16px] h-[16px] text-[var(--accent)] shrink-0" aria-hidden="true" />
                    <span>{clientType}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5 bg-[var(--bg-alt)] rounded-[var(--radius-md)] border border-[var(--border)] p-[28px] flex flex-col gap-[16px]">
              <h2 className="font-editorial text-[22px] font-semibold text-[var(--primary)] m-0">
                Corporate Profile Details
              </h2>
              <dl className="flex flex-col gap-[12px] m-0 text-[13px]">
                <div className="pb-[10px] border-b border-[var(--border)]">
                  <dt className="text-[var(--text-muted)]">Organization</dt>
                  <dd className="text-[var(--primary)] font-semibold m-0 mt-[2px]">{BRAND_INFO.name}</dd>
                </div>
                <div className="pb-[10px] border-b border-[var(--border)]">
                  <dt className="text-[var(--text-muted)]">Website</dt>
                  <dd className="text-[var(--primary)] font-semibold m-0 mt-[2px]">{BRAND_INFO.domain}</dd>
                </div>
                <div className="pb-[10px] border-b border-[var(--border)]">
                  <dt className="text-[var(--text-muted)]">Primary Instrument</dt>
                  <dd className="text-[var(--primary)] font-semibold m-0 mt-[2px]">Leica TS03 R500 Total Station</dd>
                </div>
                <div className="pb-[10px] border-b border-[var(--border)]">
                  <dt className="text-[var(--text-muted)]">Office Location</dt>
                  <dd className="text-[var(--text-muted)] m-0 mt-[2px]">{BRAND_INFO.officeAddressPlaceholder}</dd>
                </div>
                <div>
                  <dt className="text-[var(--text-muted)]">Service Coverage</dt>
                  <dd className="text-[var(--text-muted)] m-0 mt-[2px]">{BRAND_INFO.serviceRegionPlaceholder}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Quality Workflow */}
      <section className="py-[64px] lg:py-[80px] bg-[var(--bg-alt)] border-b border-[var(--border)]">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="mb-[48px]">
            <SectionHeading
              eyebrow="Field-to-CAD Process"
              title="How Every Survey Engagement Is Executed"
              description="A four-stage quality sequence designed to eliminate ambiguity between field measurements and final engineering drawings."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {QUALITY_WORKFLOW_STEPS.map((item, idx) => (
              <MotionReveal key={item.step} delay={idx * 0.05}>
                <div className="h-full bg-[var(--bg)] rounded-[var(--radius-md)] border border-[var(--border)] p-[24px] flex flex-col gap-[10px]">
                  <span className="text-[13px] font-semibold text-[var(--accent-hover)] tabular-nums">
                    Stage {item.step}
                  </span>
                  <h3 className="font-editorial text-[18px] font-semibold text-[var(--primary)] m-0">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.65] m-0">
                    {item.detail}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Principles & Deliverables */}
      <section className="py-[64px] lg:py-[80px] bg-[var(--bg)]">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[40px] items-start">
            <div className="lg:col-span-6 flex flex-col gap-[20px]">
              <SectionHeading
                eyebrow="Engineering Values"
                title="Why Project Teams Work With GeoAxis"
              />
              <div className="flex flex-col gap-[16px]">
                {WHY_GEOAXIS_ITEMS.map((item) => (
                  <div
                    key={item.number}
                    className="p-[20px] rounded-[var(--radius-sm)] bg-[var(--bg-alt)] border border-[var(--border)]"
                  >
                    <h3 className="font-editorial text-[18px] font-semibold text-[var(--primary)] m-0">
                      {item.number}. {item.title}
                    </h3>
                    <p className="text-[13px] text-[var(--text-muted)] leading-[1.6] mt-[6px] mb-0">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-[20px]">
              <SectionHeading
                eyebrow="Standard Outputs"
                title="Consistent Technical Deliverables"
              />
              <div className="flex flex-col gap-[16px]">
                {DELIVERABLES.map((item) => (
                  <div
                    key={item.id}
                    className="p-[20px] rounded-[var(--radius-sm)] bg-[var(--bg)] border border-[var(--border)]"
                  >
                    <div className="flex items-center justify-between gap-[12px]">
                      <h3 className="font-editorial text-[18px] font-semibold text-[var(--primary)] m-0">
                        {item.title}
                      </h3>
                      <span className="text-[12px] font-semibold text-[var(--accent-hover)]">
                        {item.formatTag}
                      </span>
                    </div>
                    <p className="text-[13px] text-[var(--text-muted)] leading-[1.6] mt-[6px] mb-0">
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
