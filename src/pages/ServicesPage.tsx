import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { SURVEY_SERVICES, buildWhatsAppUrl } from "../data/siteData";
import { ButtonLink, SectionHeading, MotionReveal } from "../components/ui/Primitives";
import { ProjectBlueprintSchematic } from "../components/SurveyIllustrations";
import SurveyCalculator from "../components/SurveyCalculator";

export default function ServicesPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location.hash]);

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[var(--primary)] text-[var(--bg)] py-[64px] lg:py-[80px] survey-grid-navy">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="max-w-[760px]">
            <p className="text-[13px] font-semibold text-[var(--color-6)] mb-[10px]">
              Surveying Capabilities
            </p>
            <h1 className="font-editorial text-[36px] sm:text-[44px] font-bold text-[var(--bg)] leading-[1.15] m-0">
              Precision Surveying Services From Reconnaissance to Handover
            </h1>
            <p className="text-[16px] text-[var(--bg-alt)]/85 leading-[1.65] mt-[16px] mb-0">
              Explore all six core surveying disciplines delivered by GeoAxis Surveys, including field methodology, engineering deliverables, and interactive conversion tools.
            </p>
          </div>

          {/* Quick Jump Index */}
          <nav
            aria-label="Jump to surveying service"
            className="mt-[32px] pt-[24px] border-t border-white/15 flex flex-wrap gap-[10px]"
          >
            {SURVEY_SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="px-[14px] py-[8px] rounded-[var(--radius-sm)] bg-white/10 text-[var(--bg)] text-[13px] font-medium hover:bg-[var(--accent)] transition-colors duration-200 whitespace-nowrap"
              >
                {service.code}. {service.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="py-[64px] lg:py-[80px] bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px] flex flex-col gap-[40px]">
          {SURVEY_SERVICES.map((service, idx) => (
            <MotionReveal key={service.id} delay={0.04}>
              <article
                id={service.id}
                className="scroll-mt-[96px] bg-[var(--bg)] rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden shadow-[var(--shadow-sm)] grid grid-cols-1 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-5 bg-[var(--bg-alt)] flex flex-col justify-between border-b lg:border-b-0 ${
                    idx % 2 === 0 ? "lg:border-r" : "lg:order-2 lg:border-l"
                  } border-[var(--border)]`}
                >
                  <ProjectBlueprintSchematic type={service.schematicType} title={service.name} />
                  <div className="p-[24px] flex flex-col gap-[12px]">
                    <h3 className="text-[13px] font-semibold text-[var(--primary)] m-0">
                      Ideal Applications
                    </h3>
                    <ul className="flex flex-col gap-[8px] list-none p-0 m-0">
                      {service.idealFor.map((useCase) => (
                        <li
                          key={useCase}
                          className="flex items-start gap-[8px] text-[13px] text-[var(--text-muted)]"
                        >
                          <Check
                            className="w-[15px] h-[15px] text-[var(--accent)] shrink-0 mt-[3px]"
                            aria-hidden="true"
                          />
                          <span>{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-7 p-[24px] sm:p-[32px] flex flex-col justify-between gap-[24px]">
                  <div className="flex flex-col gap-[14px]">
                    <span className="text-[13px] font-semibold text-[var(--accent-hover)] tabular-nums">
                      Service {service.code}
                    </span>
                    <h2 className="font-editorial text-[26px] sm:text-[30px] font-semibold text-[var(--primary)] leading-[1.2] m-0">
                      {service.name}
                    </h2>
                    <p className="text-[14px] text-[var(--text-muted)] leading-[1.7] m-0">
                      {service.fullDescription}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px] pt-[8px]">
                      <div>
                        <h3 className="text-[13px] font-semibold text-[var(--primary)] mb-[10px]">
                          Field Methodology
                        </h3>
                        <ul className="flex flex-col gap-[8px] list-none p-0 m-0">
                          {service.methodology.map((step) => (
                            <li
                              key={step}
                              className="text-[13px] text-[var(--text-muted)] leading-[1.55] flex items-start gap-[8px]"
                            >
                              <span
                                className="text-[var(--accent-hover)] font-bold shrink-0"
                                aria-hidden="true"
                              >
                                ·
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-[13px] font-semibold text-[var(--primary)] mb-[10px]">
                          Standard Deliverables
                        </h3>
                        <ul className="flex flex-col gap-[8px] list-none p-0 m-0">
                          {service.deliverables.map((del) => (
                            <li
                              key={del}
                              className="text-[13px] text-[var(--text-muted)] leading-[1.55] flex items-start gap-[8px]"
                            >
                              <Check
                                className="w-[15px] h-[15px] text-[var(--primary)] shrink-0 mt-[3px]"
                                aria-hidden="true"
                              />
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-[20px] border-t border-[var(--border)] flex flex-wrap items-center gap-[12px]">
                    <ButtonLink to={`/contact?service=${service.id}`} variant="primary" size="md">
                      Request Quotation
                      <ArrowRight className="w-[15px] h-[15px]" aria-hidden="true" />
                    </ButtonLink>
                    <ButtonLink
                      href={buildWhatsAppUrl(
                        `Hello GeoAxis Surveys, I would like to enquire about ${service.name} for our project site.`
                      )}
                      external
                      variant="whatsapp"
                      size="md"
                    >
                      <MessageCircle className="w-[15px] h-[15px]" aria-hidden="true" />
                      Enquire on WhatsApp
                    </ButtonLink>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* Interactive Calculator Section */}
      <section className="py-[64px] lg:py-[80px] bg-[var(--bg-alt)]">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="mb-[32px]">
            <SectionHeading
              eyebrow="Engineering Reference Tool"
              title="Interactive Distance, Area & RL Calculator"
              description="Estimate unit conversions, Reduced Level (RL) elevation transfers, and slope reductions while scoping your project."
            />
          </div>
          <SurveyCalculator />
        </div>
      </section>
    </div>
  );
}
