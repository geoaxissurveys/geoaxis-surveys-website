import React, { useState } from "react";
import { ArrowRight, Check, Info } from "lucide-react";
import { PROJECT_SCOPES } from "../data/siteData";
import { ButtonLink, MotionReveal } from "../components/ui/Primitives";
import { ProjectBlueprintSchematic } from "../components/SurveyIllustrations";

const FILTER_CATEGORIES = [
  "All Scopes",
  "Topographical Survey",
  "Total Station Survey",
  "Boundary Survey",
  "Contour Survey",
  "Layout & Building Marking",
  "As-Built Survey",
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Scopes");

  const filteredScopes =
    selectedCategory === "All Scopes"
      ? PROJECT_SCOPES
      : PROJECT_SCOPES.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[var(--primary)] text-[var(--bg)] py-[64px] lg:py-[80px] survey-grid-navy">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="max-w-[760px]">
            <p className="text-[13px] font-semibold text-[var(--color-6)] mb-[10px]">
              Project Scope Gallery
            </p>
            <h1 className="font-editorial text-[36px] sm:text-[44px] font-bold text-[var(--bg)] leading-[1.15] m-0">
              Surveying Applications &amp; Engineering Blueprint Scopes
            </h1>
            <p className="text-[16px] text-[var(--bg-alt)]/85 leading-[1.65] mt-[16px] mb-0">
              Review how GeoAxis Surveys structures field control, data capture, and CAD deliverables across different land and building surveying engagements.
            </p>
          </div>
        </div>
      </section>

      {/* Transparency Notice + Category Filters + Grid */}
      <section className="py-[64px] lg:py-[80px] bg-[var(--bg)]">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          {/* Transparent Photo Documentation Note */}
          <div className="mb-[32px] p-[20px] rounded-[var(--radius-md)] bg-[var(--bg-alt)] border border-[var(--border)] flex items-start gap-[12px]">
            <Info className="w-[18px] h-[18px] text-[var(--primary-light)] shrink-0 mt-[2px]" aria-hidden="true" />
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.6] m-0">
              <strong className="text-[var(--primary)]">Authentic documentation policy:</strong>{" "}
              Each entry below uses precision technical CAD schematics to represent GeoAxis Surveys&apos; real surveying workflows. Actual site photographs and client-specific case records are published exclusively upon written client permission.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter project scopes by survey type"
            className="flex flex-wrap items-center gap-[8px] mb-[32px]"
          >
            {FILTER_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`px-[16px] py-[10px] rounded-[var(--radius-sm)] text-[13px] font-semibold whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer transition-colors duration-200 ${
                    active
                      ? "bg-[var(--primary)] text-[var(--bg)] border border-[var(--primary)]"
                      : "bg-[var(--bg)] text-[var(--text-muted)] border border-[var(--border)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Gallery Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
            {filteredScopes.map((item, idx) => (
              <MotionReveal key={item.id} delay={idx * 0.04}>
                <article className="h-full bg-[var(--bg)] rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden flex flex-col justify-between hover:shadow-[var(--shadow-sm)] transition-shadow duration-200">
                  <div>
                    <ProjectBlueprintSchematic type={item.schematicType} title={item.title} />
                    <div className="p-[24px] flex flex-col gap-[12px]">
                      <p className="text-[12px] text-[var(--text-muted)] m-0">
                        <span>{item.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{item.siteType}</span>
                      </p>
                      <h2 className="font-editorial text-[20px] font-semibold text-[var(--primary)] m-0">
                        {item.title}
                      </h2>
                      <p className="text-[14px] text-[var(--text-muted)] leading-[1.6] m-0">
                        {item.scopeSummary}
                      </p>
                      <ul className="flex flex-col gap-[6px] list-none p-0 pt-[6px] m-0">
                        {item.workflowNotes.map((note) => (
                          <li
                            key={note}
                            className="flex items-start gap-[8px] text-[13px] text-[var(--primary)]"
                          >
                            <Check
                              className="w-[15px] h-[15px] text-[var(--accent)] shrink-0 mt-[3px]"
                              aria-hidden="true"
                            />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-[24px] py-[16px] border-t border-[var(--border)] bg-[var(--bg-alt)]/50 flex flex-col gap-[12px]">
                    <p className="text-[12px] text-[var(--text-muted)] m-0">
                      Deliverables:{" "}
                      <span className="text-[var(--primary)] font-medium">
                        {item.deliverableFormat}
                      </span>
                    </p>
                    <ButtonLink
                      to={`/contact?service=${item.serviceId}`}
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      Enquire About Similar Scope
                      <ArrowRight className="w-[14px] h-[14px]" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
