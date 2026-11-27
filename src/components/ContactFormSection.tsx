import React, { useState, useEffect } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle, Phone, Mail, MessageCircle, MapPin } from "lucide-react";
import { BRAND_INFO, CORE_SERVICES_CATALOG, SURVEY_SERVICES, buildWhatsAppUrl } from "../data/siteData";
import { Button, ButtonLink, SectionHeading, MotionReveal } from "./ui/Primitives";
import SocialLinks from "./SocialLinks";

interface ContactFormSectionProps {
  initialService?: string;
  compactHeader?: boolean;
  showConnectWithUs?: boolean;
}

export default function ContactFormSection({
  initialService,
  compactHeader = false,
  showConnectWithUs = false,
}: ContactFormSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const allServiceOptions = [
    ...CORE_SERVICES_CATALOG.map((item) => ({ id: item.id, name: item.name })),
    ...SURVEY_SERVICES.filter(
      (legacy) => !CORE_SERVICES_CATALOG.some((c) => c.id === legacy.id)
    ).map((item) => ({ id: item.id, name: item.name })),
  ];

  const [service, setService] = useState(
    initialService && allServiceOptions.some((s) => s.id === initialService)
      ? initialService
      : allServiceOptions[0].id
  );
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submissionError, setSubmissionError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService && allServiceOptions.some((s) => s.id === initialService)) {
      setService(initialService);
    }
  }, [initialService]);

  const selectedServiceName =
    allServiceOptions.find((s) => s.id === service)?.name || "Land Surveying";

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
    "w-full min-h-[44px] px-[14px] py-[10px] rounded-[8px] border bg-[#061522] text-white text-[14px] placeholder:text-[#8FA3B8]/70 transition-[border-color,background-color] duration-200 focus:border-[#E85D04] focus:bg-[#081A2A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A] disabled:opacity-60";

  return (
    <section
      id="contact-form"
      aria-labelledby="contact-section-heading"
      className="py-[72px] sm:py-[88px] lg:py-[104px] bg-[#0A1B2A] border-t border-white/12"
    >
      <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
        {!compactHeader && (
          <MotionReveal>
            <div className="mb-[48px]">
              <SectionHeading
                headingId="contact-section-heading"
                eyebrow="Project Enquiry & Quotation"
                title="Request a Surveying Proposal"
                description="Share your site location, approximate area, and required deliverables. Our survey coordination team responds with a structured scope and mobilization schedule."
              />
            </div>
          </MotionReveal>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[40px] xl:gap-[48px] items-start">
          {/* Contact Form Card */}
          <MotionReveal className="lg:col-span-7 min-w-0">
            <div className="bg-[#0D2235] rounded-[14px] border border-white/12 shadow-[0_16px_40px_rgba(0,0,0,0.4)] p-[24px] sm:p-[32px]">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-[32px] text-center flex flex-col items-center gap-[16px]"
                >
                  <div className="w-[58px] h-[58px] rounded-[var(--radius-full)] bg-[#102B42] border border-[#E85D04]/45 flex items-center justify-center">
                    <CheckCircle2 className="w-[28px] h-[28px] text-[#E85D04]" aria-hidden="true" />
                  </div>
                  <h3 className="type-subsection-title text-white m-0">
                    Request received successfully.
                  </h3>
                  <p className="text-[14px] text-[#C4D0DC] max-w-[440px] leading-[1.68] m-0">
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
                    <h3 className="type-subsection-title text-white m-0">
                      Quotation Request Form
                    </h3>
                    <p className="text-[13px] text-[#8FA3B8] mt-[4px] mb-0">
                      Fields marked with * are required.
                    </p>
                  </div>

                  {submissionError && (
                    <div
                      role="alert"
                      className="p-[14px] rounded-[8px] bg-[#E85D04]/12 border border-[#FF7A1A]/65 text-[#FFD2B3] text-[13px] font-medium flex items-start gap-[10px]"
                    >
                      <AlertCircle className="w-[18px] h-[18px] text-[#FF7A1A] shrink-0 mt-[1px]" aria-hidden="true" />
                      <span>{submissionError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                    <div className="flex flex-col gap-[6px]">
                      <label htmlFor="enquiry-name" className="text-[13px] font-semibold text-white">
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
                          fieldErrors.name ? "border-[#FF7A1A]" : "border-white/15"
                        }`}
                      />
                      {fieldErrors.name && (
                        <span id="err-name" className="text-[12px] text-[#FF9B54]">
                          {fieldErrors.name}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-[6px]">
                      <label htmlFor="enquiry-phone" className="text-[13px] font-semibold text-white">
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
                          fieldErrors.phone ? "border-[#FF7A1A]" : "border-white/15"
                        }`}
                      />
                      {fieldErrors.phone && (
                        <span id="err-phone" className="text-[12px] text-[#FF9B54]">
                          {fieldErrors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                    <div className="flex flex-col gap-[6px]">
                      <label htmlFor="enquiry-email" className="text-[13px] font-semibold text-white">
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
                          fieldErrors.email ? "border-[#FF7A1A]" : "border-white/15"
                        }`}
                      />
                      {fieldErrors.email && (
                        <span id="err-email" className="text-[12px] text-[#FF9B54]">
                          {fieldErrors.email}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-[6px]">
                      <label htmlFor="enquiry-service" className="text-[13px] font-semibold text-white">
                        Surveying Service Required *
                      </label>
                      <select
                        id="enquiry-service"
                        required
                        disabled={isSubmitting}
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className={`${inputBase} border-white/15 cursor-pointer`}
                      >
                        {allServiceOptions.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-[6px]">
                    <label htmlFor="enquiry-location" className="text-[13px] font-semibold text-white">
                      Site Location &amp; Approximate Area (Optional)
                    </label>
                    <input
                      id="enquiry-location"
                      type="text"
                      disabled={isSubmitting}
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Industrial plot, 2.5 acres — city or locality"
                      className={`${inputBase} border-white/15`}
                    />
                  </div>

                  <div className="flex flex-col gap-[6px]">
                    <label htmlFor="enquiry-message" className="text-[13px] font-semibold text-white">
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
                      className={`${inputBase} min-h-[116px] resize-y ${
                        fieldErrors.message ? "border-[#FF7A1A]" : "border-white/15"
                      }`}
                    />
                    {fieldErrors.message && (
                      <span id="err-message" className="text-[12px] text-[#FF9B54]">
                        {fieldErrors.message}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-[12px] pt-[6px]">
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
          </MotionReveal>

          {/* Direct Contact Channels Column */}
          <MotionReveal delay={0.1} className="lg:col-span-5 min-w-0">
            <aside className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-[20px]">
              <div className="bg-[#102B42] text-white rounded-[14px] border border-white/14 p-[28px] shadow-[0_16px_40px_rgba(0,0,0,0.42)] flex flex-col gap-[20px]">
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#E85D04] m-0">
                    Direct Survey Coordination
                  </p>
                  <h3 className="type-subsection-title text-white mt-[8px] mb-0">
                    Speak with GeoAxis Surveys
                  </h3>
                  <p className="text-[14px] text-[#C4D0DC] mt-[8px] mb-0 leading-[1.68]">
                    Need to share a CAD drawing, plot sketch, or urgent stakeout schedule? Reach our team directly through phone, email, or WhatsApp.
                  </p>
                </div>

                <div className="flex flex-col gap-[16px] pt-[14px] border-t border-white/12">
                  <div className="flex items-start gap-[12px]">
                    <Phone className="w-[18px] h-[18px] text-[#E85D04] shrink-0 mt-[3px]" aria-hidden="true" />
                    <div>
                      <p className="text-[12px] text-[#8FA3B8] m-0">Phone</p>
                      <a
                        href={BRAND_INFO.phoneHref}
                        className="text-[16px] font-semibold text-white hover:text-[#FF7A1A] no-underline transition-colors duration-200 tabular-nums"
                      >
                        {BRAND_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-[12px]">
                    <Mail className="w-[18px] h-[18px] text-[#E85D04] shrink-0 mt-[3px]" aria-hidden="true" />
                    <div>
                      <p className="text-[12px] text-[#8FA3B8] m-0">Email</p>
                      <a
                        href={`mailto:${BRAND_INFO.email}`}
                        className="text-[15px] font-semibold text-white hover:text-[#FF7A1A] no-underline transition-colors duration-200 break-all"
                      >
                        {BRAND_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-[12px]">
                    <MapPin className="w-[18px] h-[18px] text-[#E85D04] shrink-0 mt-[3px]" aria-hidden="true" />
                    <div>
                      <p className="text-[12px] text-[#8FA3B8] m-0">Registered Office Address</p>
                      <p className="text-[14px] font-medium text-[#C4D0DC] m-0 mt-[2px] leading-[1.55]">
                        {BRAND_INFO.officeAddress}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#0D2235] rounded-[14px] border border-white/12 p-[24px] flex flex-col gap-[10px]">
                <h4 className="type-card-title text-white m-0">
                  Helpful Details to Include
                </h4>
                <ul className="text-[13px] text-[#C4D0DC] leading-[1.7] pl-[18px] m-0 flex flex-col gap-[6px]">
                  <li>Site location pin or nearest landmark</li>
                  <li>Approximate plot dimensions or acreage</li>
                  <li>Required survey type and preferred CAD/PDF deliverables</li>
                  <li>Target mobilization date and site access conditions</li>
                </ul>
              </div>

              {showConnectWithUs && (
                <div className="md:col-span-2 lg:col-span-1 bg-[#0D2235] rounded-[14px] border border-white/12 p-[24px] flex flex-col gap-[12px]">
                  <h4 className="type-card-title text-white m-0">
                    Connect With Us
                  </h4>
                  <p className="text-[13px] text-[#C4D0DC] leading-[1.6] m-0">
                    Follow GeoAxis Surveys for field updates, project scopes, and surveying insights.
                  </p>
                  <SocialLinks variant="labeled" className="pt-[4px]" />
                </div>
              )}
            </aside>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
