import React, { useState, useEffect } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle, Phone, Mail, MessageCircle, MapPin } from "lucide-react";
import { BRAND_INFO, SURVEY_SERVICES, buildWhatsAppUrl } from "../data/siteData";
import { Button, ButtonLink, SectionHeading } from "./ui/Primitives";

interface ContactFormSectionProps {
  initialService?: string;
  compactHeader?: boolean;
}

export default function ContactFormSection({
  initialService,
  compactHeader = false,
}: ContactFormSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(initialService || SURVEY_SERVICES[0].id);
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submissionError, setSubmissionError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService && SURVEY_SERVICES.some((s) => s.id === initialService)) {
      setService(initialService);
    }
  }, [initialService]);

  const selectedServiceName =
    SURVEY_SERVICES.find((s) => s.id === service)?.name || "Land Surveying";

  const validate = () => {
    const errors: Record<string, string> = {};

    if (!name.trim() || name.trim().length < 2) {
      errors.name = "Please enter your full name or organization.";
    }

    const phoneRegex = /^(?:\+?91[-\s]?)?[6789]\d{9}$/;
    if (!phone.trim()) {
      errors.phone = "Please enter your mobile number.";
    } else if (!phoneRegex.test(phone.trim().replace(/\s+/g, ""))) {
      errors.phone = "Enter a valid 10-digit Indian mobile number (e.g., +91 81050 25743).";
    }

    if (email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        errors.email = "Please enter a valid email address.";
      }
    }

    if (!service) {
      errors.service = "Please select a surveying service.";
    }

    if (!message.trim() || message.trim().length < 10) {
      errors.message = "Please provide brief site scope details (at least 10 characters).";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError("");

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          service: selectedServiceName,
          location: location.trim(),
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || "Unable to send your request.");
      }

      setSubmitted(true);
      setName("");
      setPhone("");
      setEmail("");
      setLocation("");
      setMessage("");
      setFieldErrors({});
    } catch (err) {
      setSubmissionError(
        err instanceof Error && err.message
          ? err.message
          : "Unable to send your request. Please try again or contact us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "w-full min-h-[44px] px-[14px] py-[10px] rounded-[var(--radius-sm)] border bg-[var(--bg)] text-[var(--primary)] text-[14px] placeholder:text-[var(--text-muted)]/70 transition-colors duration-200 focus:border-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-60 disabled:bg-[var(--bg-alt)]";

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-section-heading"
      className="py-[64px] lg:py-[80px] bg-[var(--bg-alt)] border-t border-[var(--border)]"
    >
      <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
        {!compactHeader && (
          <div className="mb-[48px]">
            <SectionHeading
              headingId="contact-section-heading"
              eyebrow="Project Enquiry & Quotation"
              title="Request a Surveying Proposal"
              description="Share your site location, approximate area, and required deliverables. Our survey coordination team responds with a structured scope and mobilization schedule."
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-start">
          {/* Contact Form Card */}
          <div className="lg:col-span-7 bg-[var(--bg)] rounded-[var(--radius-md)] border border-[var(--border)] shadow-[var(--shadow-sm)] p-[24px] sm:p-[32px]">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="py-[32px] text-center flex flex-col items-center gap-[16px]"
              >
                <div className="w-[56px] h-[56px] rounded-[var(--radius-full)] bg-[var(--bg-alt)] border border-[var(--border)] flex items-center justify-center text-[var(--primary)]">
                  <CheckCircle2 className="w-[28px] h-[28px] text-[var(--accent)]" aria-hidden="true" />
                </div>
                <h3 className="font-editorial text-[22px] font-semibold text-[var(--primary)] m-0">
                  Request received successfully.
                </h3>
                <p className="text-[14px] text-[var(--text-muted)] max-w-[440px] m-0">
                  Our survey team will contact you shortly. For urgent site mobilization, you can also reach us directly by phone or WhatsApp.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-[12px] pt-[8px]">
                  <Button
                    type="button"
                    variant="navy"
                    size="sm"
                    onClick={() => setSubmitted(false)}
                  >
                    Submit Another Enquiry
                  </Button>
                  <ButtonLink
                    href={buildWhatsAppUrl(
                      `Hello GeoAxis Surveys, I just submitted an enquiry for ${selectedServiceName} via ${BRAND_INFO.domain}.`
                    )}
                    external
                    variant="whatsapp"
                    size="sm"
                  >
                    <MessageCircle className="w-[15px] h-[15px]" aria-hidden="true" />
                    Follow Up on WhatsApp
                  </ButtonLink>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[20px]">
                <div>
                  <h3 className="font-editorial text-[22px] font-semibold text-[var(--primary)] m-0">
                    Quotation Request Form
                  </h3>
                  <p className="text-[13px] text-[var(--text-muted)] mt-[4px] mb-0">
                    Fields marked with * are required.
                  </p>
                </div>

                {submissionError && (
                  <div
                    role="alert"
                    className="p-[14px] rounded-[var(--radius-sm)] bg-[var(--bg-alt)] border border-[var(--accent-hover)] text-[var(--accent-hover)] text-[13px] font-medium flex items-start gap-[10px]"
                  >
                    <AlertCircle className="w-[18px] h-[18px] shrink-0 mt-[1px]" aria-hidden="true" />
                    <span>{submissionError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                  <div className="flex flex-col gap-[6px]">
                    <label htmlFor="enquiry-name" className="text-[13px] font-semibold text-[var(--primary)]">
                      Full Name / Organization *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      disabled={isSubmitting}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Arjun Mehta / Mehta Associates"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "err-name" : undefined}
                      className={`${inputBase} ${
                        fieldErrors.name ? "border-[var(--accent-hover)]" : "border-[var(--border)]"
                      }`}
                    />
                    {fieldErrors.name && (
                      <span id="err-name" className="text-[12px] text-[var(--accent-hover)]">
                        {fieldErrors.name}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-[6px]">
                    <label htmlFor="enquiry-phone" className="text-[13px] font-semibold text-[var(--primary)]">
                      Mobile Number (+91) *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      disabled={isSubmitting}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? "err-phone" : undefined}
                      className={`${inputBase} tabular-nums ${
                        fieldErrors.phone ? "border-[var(--accent-hover)]" : "border-[var(--border)]"
                      }`}
                    />
                    {fieldErrors.phone && (
                      <span id="err-phone" className="text-[12px] text-[var(--accent-hover)]">
                        {fieldErrors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                  <div className="flex flex-col gap-[6px]">
                    <label htmlFor="enquiry-email" className="text-[13px] font-semibold text-[var(--primary)]">
                      Email Address (Optional)
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      disabled={isSubmitting}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.in"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "err-email" : undefined}
                      className={`${inputBase} ${
                        fieldErrors.email ? "border-[var(--accent-hover)]" : "border-[var(--border)]"
                      }`}
                    />
                    {fieldErrors.email && (
                      <span id="err-email" className="text-[12px] text-[var(--accent-hover)]">
                        {fieldErrors.email}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-[6px]">
                    <label htmlFor="enquiry-service" className="text-[13px] font-semibold text-[var(--primary)]">
                      Surveying Service Required *
                    </label>
                    <select
                      id="enquiry-service"
                      required
                      disabled={isSubmitting}
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={`${inputBase} border-[var(--border)] cursor-pointer`}
                    >
                      {SURVEY_SERVICES.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label htmlFor="enquiry-location" className="text-[13px] font-semibold text-[var(--primary)]">
                    Site Location &amp; Approximate Area (Optional)
                  </label>
                  <input
                    id="enquiry-location"
                    type="text"
                    disabled={isSubmitting}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Industrial plot, 2.5 acres — city or locality"
                    className={`${inputBase} border-[var(--border)]`}
                  />
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label htmlFor="enquiry-message" className="text-[13px] font-semibold text-[var(--primary)]">
                    Project Scope &amp; Deliverable Requirements *
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    required
                    disabled={isSubmitting}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your survey objectives, target timeline, and required output format (AutoCAD DWG, PDF, RL table, or on-site marking)."
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? "err-message" : undefined}
                    className={`${inputBase} min-h-[112px] resize-y ${
                      fieldErrors.message ? "border-[var(--accent-hover)]" : "border-[var(--border)]"
                    }`}
                  />
                  {fieldErrors.message && (
                    <span id="err-message" className="text-[12px] text-[var(--accent-hover)]">
                      {fieldErrors.message}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-[12px] pt-[4px]">
                  <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-[16px] h-[16px] animate-spin" aria-hidden="true" />
                        Submitting Request...
                      </>
                    ) : (
                      <>
                        <Send className="w-[16px] h-[16px]" aria-hidden="true" />
                        Submit Quotation Request
                      </>
                    )}
                  </Button>

                  <ButtonLink
                    href={buildWhatsAppUrl(
                      `Hello GeoAxis Surveys, I would like a quotation for ${selectedServiceName}.${
                        location ? ` Site location: ${location}.` : ""
                      }`
                    )}
                    external
                    variant="whatsapp"
                    size="lg"
                  >
                    <MessageCircle className="w-[16px] h-[16px]" aria-hidden="true" />
                    Send via WhatsApp
                  </ButtonLink>
                </div>
              </form>
            )}
          </div>

          {/* Direct Contact Channels Column */}
          <aside className="lg:col-span-5 flex flex-col gap-[20px]">
            <div className="bg-[var(--primary)] text-[var(--bg)] rounded-[var(--radius-md)] p-[28px] shadow-[var(--shadow-md)] flex flex-col gap-[20px]">
              <div>
                <p className="text-[13px] font-semibold text-[var(--color-6)] m-0">
                  Direct Survey Coordination
                </p>
                <h3 className="font-editorial text-[22px] font-semibold text-[var(--bg)] mt-[6px] mb-0">
                  Speak with GeoAxis Surveys
                </h3>
                <p className="text-[14px] text-[var(--bg-alt)]/80 mt-[8px] mb-0 leading-[1.6]">
                  Need to share a CAD drawing, plot sketch, or urgent stakeout schedule? Reach our team directly through phone, email, or WhatsApp.
                </p>
              </div>

              <div className="flex flex-col gap-[16px] pt-[12px] border-t border-white/15">
                <div className="flex items-start gap-[12px]">
                  <Phone className="w-[18px] h-[18px] text-[var(--color-6)] shrink-0 mt-[2px]" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] text-[var(--bg-alt)]/70 m-0">Phone</p>
                    <a
                      href={BRAND_INFO.phoneHref}
                      className="text-[16px] font-semibold text-[var(--bg)] hover:text-[var(--color-6)] transition-colors duration-200 tabular-nums"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-[12px]">
                  <Mail className="w-[18px] h-[18px] text-[var(--color-6)] shrink-0 mt-[2px]" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] text-[var(--bg-alt)]/70 m-0">Email</p>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="text-[15px] font-semibold text-[var(--bg)] hover:text-[var(--color-6)] transition-colors duration-200 break-all"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-[12px]">
                  <MapPin className="w-[18px] h-[18px] text-[var(--color-6)] shrink-0 mt-[2px]" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] text-[var(--bg-alt)]/70 m-0">Office &amp; Coverage</p>
                    <p className="text-[13px] text-[var(--bg-alt)]/90 m-0 mt-[2px]">
                      {BRAND_INFO.officeAddressPlaceholder}
                    </p>
                    <p className="text-[13px] text-[var(--bg-alt)]/75 m-0 mt-[4px]">
                      {BRAND_INFO.serviceRegionPlaceholder}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[var(--bg)] rounded-[var(--radius-md)] border border-[var(--border)] p-[24px] flex flex-col gap-[10px]">
              <h4 className="font-editorial text-[18px] font-semibold text-[var(--primary)] m-0">
                Helpful Details to Include
              </h4>
              <ul className="text-[13px] text-[var(--text-muted)] leading-[1.65] pl-[18px] m-0 flex flex-col gap-[6px]">
                <li>Site location pin or nearest landmark</li>
                <li>Approximate plot dimensions or acreage</li>
                <li>Required survey type and preferred CAD/PDF deliverables</li>
                <li>Target mobilization date and site access conditions</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
