import React from "react";
import { ArrowRight, Check, FileCheck2 } from "lucide-react";
import { LEICA_EQUIPMENT_INFO } from "../data/siteData";
import { ButtonLink, SectionHeading, MotionReveal } from "../components/ui/Primitives";
import { LeicaTotalStationIllustration } from "../components/SurveyIllustrations";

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
    <div>
      {/* Page Hero */}
      <section className="bg-[var(--primary)] text-[var(--bg)] py-[64px] lg:py-[80px] survey-grid-navy">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="max-w-[760px]">
            <p className="text-[13px] font-semibold text-[var(--color-6)] mb-[10px]">
              Surveying Instrumentation
            </p>
            <h1 className="font-editorial text-[36px] sm:text-[44px] font-bold text-[var(--bg)] leading-[1.15] m-0">
              {LEICA_EQUIPMENT_INFO.model} &amp; Digital Field-to-CAD Stack
            </h1>
            <p className="text-[16px] text-[var(--bg-alt)]/85 leading-[1.65] mt-[16px] mb-0">
              Dependable land surveying starts with well-maintained optical instrumentation paired with disciplined station checks and organized digital processing.
            </p>
          </div>
        </div>
      </section>

      {/* Primary Leica TS03 R500 Spotlight */}
      <section className="py-[64px] lg:py-[80px] bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[48px] items-start">
            <div className="lg:col-span-6">
              <LeicaTotalStationIllustration />
            </div>

            <div className="lg:col-span-6 flex flex-col gap-[20px]">
              <SectionHeading
                eyebrow={LEICA_EQUIPMENT_INFO.category}
                title={LEICA_EQUIPMENT_INFO.model}
                description={LEICA_EQUIPMENT_INFO.overview}
              />

              <ul className="flex flex-col gap-[12px] list-none p-0 m-0">
                {LEICA_EQUIPMENT_INFO.workflowCapabilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-[10px] text-[14px] text-[var(--text-muted)] leading-[1.65]"
                  >
                    <Check
                      className="w-[16px] h-[16px] text-[var(--accent)] shrink-0 mt-[4px]"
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
            </div>
          </div>
        </div>
      </section>

      {/* Official Reference Datasheet Placeholder Table (Zero Invented Specs) */}
      <section className="py-[64px] lg:py-[80px] bg-[var(--bg-alt)] border-b border-[var(--border)]">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="mb-[32px]">
            <SectionHeading
              eyebrow="Specification Reference"
              title="Leica TS03 R500 Reference Summary"
              description="In accordance with technical documentation standards, exact numeric accuracy and EDM range figures are cited strictly from official Leica Geosystems datasheets and active calibration certificates."
            />
          </div>

          <div className="bg-[var(--bg)] rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden shadow-[var(--shadow-sm)]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[14px]">
                <thead className="bg-[var(--primary)] text-[var(--bg)]">
                  <tr>
                    <th className="py-[14px] px-[20px] font-semibold">Parameter</th>
                    <th className="py-[14px] px-[20px] font-semibold">Documentation Reference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {LEICA_EQUIPMENT_INFO.datasheetRows.map((row) => (
                    <tr key={row.parameter} className="hover:bg-[var(--bg-alt)]/50 transition-colors">
                      <td className="py-[14px] px-[20px] font-semibold text-[var(--primary)]">
                        {row.parameter}
                      </td>
                      <td className="py-[14px] px-[20px] text-[var(--text-muted)]">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-[20px] py-[14px] bg-[var(--bg-alt)] border-t border-[var(--border)] flex items-center gap-[10px] text-[13px] text-[var(--text-muted)]">
              <FileCheck2 className="w-[16px] h-[16px] text-[var(--primary)] shrink-0" aria-hidden="true" />
              <span>
                Need instrument calibration documentation for an institutional or tender submission? Request it alongside your quotation.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Field Verification Protocol */}
      <section className="py-[64px] lg:py-[80px] bg-[var(--bg)]">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="mb-[40px]">
            <SectionHeading
              eyebrow="Operational Discipline"
              title="Field Setup & Data Verification Protocol"
              description="Hardware accuracy only translates to reliable drawings when backed by consistent setup checks on site."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {FIELD_PROTOCOL_CARDS.map((card, idx) => (
              <MotionReveal key={card.step} delay={idx * 0.04}>
                <div className="h-full p-[24px] rounded-[var(--radius-md)] bg-[var(--bg-alt)] border border-[var(--border)] flex flex-col gap-[10px]">
                  <span className="text-[13px] font-semibold text-[var(--accent-hover)] tabular-nums">
                    Step {card.step}
                  </span>
                  <h3 className="font-editorial text-[18px] font-semibold text-[var(--primary)] m-0">
                    {card.title}
                  </h3>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.65] m-0">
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
