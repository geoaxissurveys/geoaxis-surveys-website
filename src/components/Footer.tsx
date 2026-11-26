import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { BRAND_INFO, SURVEY_SERVICES, buildWhatsAppUrl } from "../data/siteData";

const COMPANY_LINKS = [
  { label: "Home", to: "/" },
  { label: "About GeoAxis", to: "/about" },
  { label: "Surveying Services", to: "/services" },
  { label: "Project Scopes", to: "/projects" },
  { label: "Equipment", to: "/equipment" },
  { label: "Contact & Quotation", to: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--primary)] text-[var(--bg)] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px] pt-[64px] pb-[32px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-[32px] lg:gap-[48px] pb-[48px] border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-[16px]">
            <Link
              to="/"
              className="font-editorial text-[22px] font-bold text-[var(--bg)] w-fit hover:text-[var(--color-6)] transition-colors duration-200"
            >
              {BRAND_INFO.name}
            </Link>
            <p className="text-[14px] text-[var(--bg-alt)]/80 leading-[1.65] max-w-[340px]">
              {BRAND_INFO.industry}. Delivering structured land surveying, Total Station coordinate control, layout setting-out, and CAD-ready engineering deliverables.
            </p>
            <p className="text-[13px] text-[var(--color-6)] font-medium">
              Website: {BRAND_INFO.domain}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h2 className="font-editorial text-[16px] font-semibold text-[var(--bg)] mb-[16px]">
              Navigation
            </h2>
            <ul className="flex flex-col gap-[10px] list-none p-0 m-0">
              {COMPANY_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[14px] text-[var(--bg-alt)]/80 hover:text-[var(--color-6)] transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h2 className="font-editorial text-[16px] font-semibold text-[var(--bg)] mb-[16px]">
              Surveying Services
            </h2>
            <ul className="flex flex-col gap-[10px] list-none p-0 m-0">
              {SURVEY_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-[14px] text-[var(--bg-alt)]/80 hover:text-[var(--color-6)] transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 flex flex-col gap-[14px]">
            <h2 className="font-editorial text-[16px] font-semibold text-[var(--bg)] mb-[2px]">
              Contact Information
            </h2>

            <div className="flex items-start gap-[10px] text-[14px] text-[var(--bg-alt)]/85">
              <Phone className="w-[16px] h-[16px] text-[var(--color-6)] shrink-0 mt-[3px]" aria-hidden="true" />
              <a
                href={BRAND_INFO.phoneHref}
                className="hover:text-[var(--color-6)] transition-colors duration-200 tabular-nums"
              >
                {BRAND_INFO.phoneDisplay}
              </a>
            </div>

            <div className="flex items-start gap-[10px] text-[14px] text-[var(--bg-alt)]/85">
              <Mail className="w-[16px] h-[16px] text-[var(--color-6)] shrink-0 mt-[3px]" aria-hidden="true" />
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="hover:text-[var(--color-6)] transition-colors duration-200 break-all"
              >
                {BRAND_INFO.email}
              </a>
            </div>

            <div className="flex items-start gap-[10px] text-[13px] text-[var(--bg-alt)]/75">
              <MapPin className="w-[16px] h-[16px] text-[var(--color-6)] shrink-0 mt-[2px]" aria-hidden="true" />
              <span>{BRAND_INFO.officeAddressPlaceholder}</span>
            </div>

            <div className="flex items-start gap-[10px] text-[13px] text-[var(--bg-alt)]/75">
              <Clock className="w-[16px] h-[16px] text-[var(--color-6)] shrink-0 mt-[2px]" aria-hidden="true" />
              <span>{BRAND_INFO.businessHoursPlaceholder}</span>
            </div>

            <div className="pt-[6px]">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-[8px] px-[16px] py-[10px] rounded-[var(--radius-sm)] bg-[var(--color-7)] text-[var(--primary)] font-semibold text-[13px] hover:brightness-95 transition-all duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-[16px] h-[16px]" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-[24px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[12px] text-[13px] text-[var(--bg-alt)]/70">
          <p className="m-0">
            &copy; {year} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p className="m-0">
            {BRAND_INFO.registrationPlaceholder}
          </p>
        </div>
      </div>
    </footer>
  );
}
