import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, FileCode2, FileText, Table2, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import {
  SURVEY_SERVICES,
  PROJECT_SCOPES,
  WHY_GEOAXIS_ITEMS,
  DELIVERABLES,
  LEICA_EQUIPMENT_INFO,
  TESTIMONIAL_SLOTS,
  buildWhatsAppUrl,
} from "../data/siteData";
import { ButtonLink, SectionHeading, MotionReveal } from "../components/ui/Primitives";
import {
  HeroSurveySchematic,
  LeicaTotalStationIllustration,
  ProjectBlueprintSchematic,
} from "../components/SurveyIllustrations";
import SurveyCalculator from "../components/SurveyCalculator";
import ContactFormSection from "../components/ContactFormSection";

const DELIVERABLE_ICONS = [FileCode2, FileText, Table2, MapPin];

export default function HomePage() {
  const featuredScopes = PROJECT_SCOPES.slice(0, 3);

  return (
    <div>
      {/* 1. Hero Section */}
      <section
        aria-labelledby="hero-heading"
        className="bg-[var(--bg)] border-b border-[var(--border)] pt-[48px] pb-[64px] lg:pt-[64px] lg:pb-[80px]"
      >
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[48px] items-stretch">
            {/* Hero Editorial Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center gap-[20px]">
              <p className="text-[13px] font-semibold text-[var(--accent-hover)] m-0">
                Land Surveying &amp; Geodetic Engineering
              </p>

              <h1
                id="hero-heading"
                className="font-editorial text-[36px] sm:text-[42px] lg:text-[48px] font-bold text-[var(--primary)] leading-[1.15] tracking-[-0.015em] m-0"
              >
                Reliable Land Surveying and Geodetic Control for Modern Sites
              </h1>

              <p className="text-[16px] text-[var(--text-muted)] leading-[1.65] max-w-[540px] m-0">
                GeoAxis Surveys delivers Total Station coordinate mapping, topographical and contour surveys, boundary demarcation, building layout marking, and as-built verification with structured CAD outputs.
              </p>

              <div className="flex flex-wrap items-center gap-[12px] pt-[8px]">
                <ButtonLink to="/contact" variant="primary" size="lg">
                  Request Survey Quote
                  <ArrowRight className="w-[16px] h-[16px]" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink to="/services" variant="outline" size="lg">
                  Explore Services
                </ButtonLink>
              </div>

              <div className="pt-[12px] flex flex-wrap items-center gap-x-[16px] gap-y-[6px] text-[13px] text-[var(--text-muted)]">
                <span>Leica TS03 R500 Field Deployment</span>
                <span aria-hidden="true">·</span>
                <span>AutoCAD DWG &amp; PDF Deliverables</span>
                <span aria-hidden="true">·</span>
                <span>Direct Surveyor Coordination</span>
              </div>
            </div>

            {/* Hero Technical Visual Plate */}
            <div className="lg:col-span-6 flex">
              <HeroSurveySchematic />
            </div>
          </div>

          {/* Full-width 4-Column Verifiable Capability Strip */}
          <div className="mt-[48px] pt-[32px] border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
            {[
              {
                label: "Core Practice",
                value: "6 Surveying Disciplines",
                note: "Topographical, Total Station, Boundary, Contour, Layout & As-Built",
              },
              {
                label: "Field Hardware",
                value: "Leica TS03 R500",
                note: "Structured optical and EDM field measurement workflow",
              },
              {
                label: "Standard Outputs",
                value: "DWG · PDF · CSV",
                note: "Layered CAD drawings and structured RL coordinate sheets",
              },
              {
                label: "Direct Access",
                value: "Phone & WhatsApp",
                note: "Fast scope review and mobilization scheduling",
              },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-[4px]">
                <span className="text-[12px] font-medium text-[var(--text-muted)]">{item.label}</span>
                <span className="font-editorial text-[20px] font-semibold text-[var(--primary)]">
                  {item.value}
                </span>
                <span className="text-[13px] text-[var(--text-muted)] leading-[1.5]">
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section
        aria-labelledby="intro-heading"
        className="py-[64px] lg:py-[80px] bg-[var(--bg-alt)] border-b border-[var(--border)]"
      >
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <MotionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[48px] items-start">
              <div className="lg:col-span-5">
                <SectionHeading
                  headingId="intro-heading"
                  eyebrow="About GeoAxis Surveys"
                  title="Grounded Engineering Discipline Before Every Design Decision"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col gap-[16px]">
                <p className="text-[16px] text-[var(--primary)] font-medium leading-[1.65] m-0">
                  Accurate site geometry is the foundation of every building layout, boundary agreement, and civil infrastructure plan.
                </p>
                <p className="text-[14px] text-[var(--text-muted)] leading-[1.7] m-0">
                  GeoAxis Surveys serves architects, structural consultants, civil contractors, and property owners with methodical field observations and clean technical drafting. From initial land reconnaissance to pre-construction column marking and post-construction as-built documentation, our workflow emphasizes benchmark continuity, independent field checks, and clear CAD deliverables.
                </p>
                <div className="pt-[8px]">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-[8px] text-[14px] font-semibold text-[var(--primary)] hover:text-[var(--accent-hover)] transition-colors duration-200"
                  >
                    Read more about our methodology
                    <ArrowRight className="w-[16px] h-[16px]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 3. Surveying Services */}
      <section
        aria-labelledby="services-heading"
        className="py-[64px] lg:py-[80px] bg-[var(--bg)] border-b border-[var(--border)]"
      >
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[20px] mb-[48px]">
            <SectionHeading
              headingId="services-heading"
              eyebrow="Core Capabilities"
              title="Comprehensive Land Surveying Services"
              description="Structured field capture and drafting tailored to residential, commercial, industrial, and infrastructure project stages."
            />
            <ButtonLink to="/services" variant="outline" size="md">
              View All Services
              <ArrowRight className="w-[15px] h-[15px]" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
            {SURVEY_SERVICES.map((service, index) => (
              <MotionReveal key={service.id} delay={index * 0.04}>
                <article className="h-full bg-[var(--bg)] rounded-[var(--radius-md)] border border-[var(--border)] p-[24px] flex flex-col justify-between gap-[20px] hover:border-[var(--primary-light)] hover:shadow-[var(--shadow-sm)] transition-[border-color,box-shadow,transform] duration-200">
                  <div className="flex flex-col gap-[10px]">
                    <span className="text-[13px] font-semibold text-[var(--accent-hover)] tabular-nums">
                      {service.code}.
                    </span>
                    <h3 className="font-editorial text-[20px] font-semibold text-[var(--primary)] m-0">
                      {service.name}
                    </h3>
                    <p className="text-[14px] text-[var(--text-muted)] leading-[1.65] m-0">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-[16px] border-t border-[var(--border)] flex items-center justify-between gap-[12px]">
                    <Link
                      to={`/services#${service.id}`}
                      className="inline-flex items-center gap-[6px] text-[13px] font-semibold text-[var(--primary)] hover:text-[var(--accent-hover)] transition-colors duration-200 whitespace-nowrap"
                    >
                      Service details
                      <ArrowRight className="w-[14px] h-[14px]" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/contact?service=${service.id}`}
                      className="text-[13px] font-medium text-[var(--text-muted)] hover:text-[var(--primary)] transition-colors duration-200 whitespace-nowrap"
                    >
                      Get quote
                    </Link>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Leica TS03 R500 Showcase */}
      <section
        aria-labelledby="equipment-heading"
        className="py-[64px] lg:py-[80px] bg-[var(--primary)] text-[var(--bg)]"
      >
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <MotionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[48px] items-center">
              <div className="lg:col-span-6 flex flex-col gap-[20px]">
                <SectionHeading
                  headingId="equipment-heading"
                  eyebrow="Field Instrumentation"
                  title={`${LEICA_EQUIPMENT_INFO.model} Total Station`}
                  description={LEICA_EQUIPMENT_INFO.overview}
                  theme="navy"
                />

                <ul className="flex flex-col gap-[12px] list-none p-0 m-0">
                  {LEICA_EQUIPMENT_INFO.workflowCapabilities.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-[10px] text-[14px] text-[var(--bg-alt)]/90 leading-[1.6]"
                    >
                      <Check
                        className="w-[16px] h-[16px] text-[var(--color-6)] shrink-0 mt-[4px]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-[13px] text-[var(--bg-alt)]/70 m-0">
                  Official instrument accuracy and range specifications are governed by the manufacturer&apos;s Leica Geosystems TS03 R500 datasheet and calibration certificate.
                </p>

                <div className="pt-[4px]">
                  <ButtonLink to="/equipment" variant="primary" size="md">
                    View Equipment &amp; Workflow
                    <ArrowRight className="w-[16px] h-[16px]" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>

              <div className="lg:col-span-6">
                <LeicaTotalStationIllustration />
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* 5. Featured Projects (Non-Fabricated Technical Scope Showcase) */}
      <section
        aria-labelledby="projects-heading"
        className="py-[64px] lg:py-[80px] bg-[var(--bg-alt)] border-b border-[var(--border)]"
      >
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[20px] mb-[32px]">
            <SectionHeading
              headingId="projects-heading"
              eyebrow="Project Scopes & Field Capabilities"
              title="Structured Surveying Workflows Across Site Types"
              description="Representative surveying scopes illustrated with CAD schematic plates. Verified GeoAxis Surveys site photographs are published only with written client authorization."
            />
            <ButtonLink to="/projects" variant="outline" size="md">
              Browse All Scopes
              <ArrowRight className="w-[15px] h-[15px]" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
            {featuredScopes.map((project, index) => (
              <MotionReveal key={project.id} delay={index * 0.05}>
                <article className="h-full bg-[var(--bg)] rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden flex flex-col justify-between hover:shadow-[var(--shadow-sm)] transition-shadow duration-200">
                  <div>
                    <ProjectBlueprintSchematic type={project.schematicType} title={project.title} />
                    <div className="p-[24px] flex flex-col gap-[10px]">
                      <p className="text-[12px] text-[var(--text-muted)] m-0">
                        <span>{project.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{project.siteType}</span>
                      </p>
                      <h3 className="font-editorial text-[20px] font-semibold text-[var(--primary)] m-0">
                        {project.title}
                      </h3>
                      <p className="text-[14px] text-[var(--text-muted)] leading-[1.6] m-0">
                        {project.scopeSummary}
                      </p>
                    </div>
                  </div>
                  <div className="px-[24px] py-[14px] border-t border-[var(--border)] bg-[var(--bg-alt)]/50 text-[12px] text-[var(--primary)] font-medium">
                    Deliverables: {project.deliverableFormat}
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why GeoAxis */}
      <section
        aria-labelledby="why-heading"
        className="py-[64px] lg:py-[80px] bg-[var(--bg)] border-b border-[var(--border)]"
      >
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="mb-[48px]">
            <SectionHeading
              headingId="why-heading"
              eyebrow="Why GeoAxis Surveys"
              title="Built on Verification, Clarity, and Accountability"
              description="Practical surveying standards focused on giving project teams dependable coordinates and readable drawings."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
            {WHY_GEOAXIS_ITEMS.map((item, idx) => (
              <MotionReveal key={item.number} delay={idx * 0.04}>
                <div className="h-full p-[28px] rounded-[var(--radius-md)] bg-[var(--bg-alt)] border border-[var(--border)] flex flex-col gap-[10px]">
                  <span className="text-[13px] font-semibold text-[var(--accent-hover)] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="font-editorial text-[20px] font-semibold text-[var(--primary)] m-0">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-[var(--text-muted)] leading-[1.65] m-0">
                    {item.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Survey Deliverables */}
      <section
        aria-labelledby="deliverables-heading"
        className="py-[64px] lg:py-[80px] bg-[var(--bg-alt)] border-b border-[var(--border)]"
      >
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="mb-[48px]">
            <SectionHeading
              headingId="deliverables-heading"
              eyebrow="Survey Deliverables"
              title="Engineering Outputs Ready for Design and Site Execution"
              description="Every completed engagement includes organized digital files and physical references agreed prior to field mobilization."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]">
            {DELIVERABLES.map((item, idx) => {
              const Icon = DELIVERABLE_ICONS[idx % DELIVERABLE_ICONS.length];
              return (
                <MotionReveal key={item.id} delay={idx * 0.04}>
                  <div className="h-full bg-[var(--bg)] rounded-[var(--radius-md)] border border-[var(--border)] p-[24px] flex flex-col justify-between gap-[16px]">
                    <div className="flex flex-col gap-[12px]">
                      <div className="w-[40px] h-[40px] rounded-[var(--radius-sm)] bg-[var(--bg-alt)] border border-[var(--border)] flex items-center justify-center text-[var(--primary)]">
                        <Icon className="w-[20px] h-[20px]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[12px] font-semibold text-[var(--accent-hover)] m-0">
                          {item.formatTag}
                        </p>
                        <h3 className="font-editorial text-[18px] font-semibold text-[var(--primary)] mt-[4px] mb-0">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-[13px] text-[var(--text-muted)] leading-[1.6] m-0">
                        {item.description}
                      </p>
                    </div>
                    <p className="text-[12px] text-[var(--primary)] pt-[12px] border-t border-[var(--border)] m-0">
                      {item.usage}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Interactive Surveying Calculator */}
      <section
        id="calculator"
        aria-labelledby="calculator-heading"
        className="py-[64px] lg:py-[80px] bg-[var(--bg)] border-b border-[var(--border)]"
      >
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="mb-[32px]">
            <SectionHeading
              headingId="calculator-heading"
              eyebrow="Interactive Field Utilities"
              title="Surveying Unit, Elevation & RL Calculator"
              description="Convert linear distances and land areas, compute Reduced Levels (RL) using the Height of Instrument method, or reduce slope distances."
            />
          </div>
          <SurveyCalculator />
        </div>
      </section>

      {/* 9. Customer Testimonials (Strict Anti-Fabrication Verified Policy) */}
      <section
        aria-labelledby="testimonials-heading"
        className="py-[64px] lg:py-[80px] bg-[var(--bg-alt)]"
      >
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[20px] mb-[40px]">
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
              variant="outline"
              size="md"
            >
              <MessageCircle className="w-[16px] h-[16px]" aria-hidden="true" />
              Request References
            </ButtonLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
            {TESTIMONIAL_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="bg-[var(--bg)] rounded-[var(--radius-md)] border border-[var(--border)] p-[24px] flex flex-col justify-between gap-[16px]"
              >
                <div className="flex flex-col gap-[10px]">
                  <div className="flex items-center gap-[8px] text-[12px] font-semibold text-[var(--primary-light)]">
                    <ShieldCheck className="w-[16px] h-[16px] text-[var(--accent)]" aria-hidden="true" />
                    <span>{slot.statusLabel}</span>
                  </div>
                  <h3 className="font-editorial text-[18px] font-semibold text-[var(--primary)] m-0">
                    {slot.sector}
                  </h3>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.65] m-0">
                    {slot.placeholderGuidance}
                  </p>
                </div>
                <p className="text-[12px] text-[var(--text-muted)] pt-[12px] border-t border-[var(--border)] m-0">
                  Scope category: <span className="text-[var(--primary)] font-medium">{slot.serviceType}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Contact and Quotation Form */}
      <ContactFormSection />
    </div>
  );
}
