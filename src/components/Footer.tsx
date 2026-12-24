import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { BRAND_INFO, SURVEY_SERVICES, buildWhatsAppUrl } from "../data/siteData";
import GeoAxisLogo from "./GeoAxisLogo";
import SocialLinks from "./SocialLinks";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-transparent px-[10px] sm:px-[14px] pb-[10px] sm:pb-[14px]">
      <div className="hk-glass-accent text-white rounded-[28px] sm:rounded-[36px] overflow-hidden">
      <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px] pt-[72px] pb-[36px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-[36px] lg:gap-[40px] xl:gap-[52px] pb-[48px] border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-[16px]">
            <Link
              to="/"
              aria-label="GeoAxis Surveys Home"
              className="group inline-flex items-center w-fit no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A1A] rounded-[8px]"
            >
              <GeoAxisLogo variant="footer" />
            </Link>
            <p className="text-[14px] text-[#C9BEB4] leading-[1.7] max-w-[340px] m-0">
              {BRAND_INFO.industry}. Delivering structured land surveying, Total Station coordinate control, layout setting-out, and CAD-ready engineering deliverables.
            </p>
            <p className="text-[13px] text-[#E85D04] font-semibold tracking-[0.02em] m-0">
              {BRAND_INFO.domain}
            </p>
            <div className="pt-[10px] flex flex-col gap-[12px]">
              <h2 className="font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-white m-0">
                Follow GeoAxis Surveys
              </h2>
              <SocialLinks variant="icons" />
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2">
            <h2 className="type-footer-heading text-white mb-[16px] mt-0">
              Navigation
            </h2>
            <ul className="flex flex-col gap-[10px] list-none p-0 m-0">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[14px] text-[#C9BEB4] hover:text-[#FF7A1A] no-underline transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Surveying Services */}
          <div className="lg:col-span-3">
            <h2 className="type-footer-heading text-white mb-[16px] mt-0">
              Surveying Services
            </h2>
            <ul className="flex flex-col gap-[10px] list-none p-0 m-0">
              {SURVEY_SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-[14px] text-[#C9BEB4] hover:text-[#FF7A1A] no-underline transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Configured Contact Information */}
          <div className="lg:col-span-3 flex flex-col gap-[14px]">
            <h2 className="type-footer-heading text-white mb-[2px] mt-0">
              Contact Information
            </h2>

            <div className="flex items-start gap-[10px] text-[14px] text-[#C9BEB4]">
              <Phone className="w-[16px] h-[16px] text-[#E85D04] shrink-0 mt-[3px]" aria-hidden="true" />
              <a
                href={BRAND_INFO.phoneHref}
                className="text-white font-medium hover:text-[#FF7A1A] no-underline transition-colors duration-200 tabular-nums"
              >
                {BRAND_INFO.phoneDisplay}
              </a>
            </div>

            <div className="flex items-start gap-[10px] text-[14px] text-[#C9BEB4]">
              <Mail className="w-[16px] h-[16px] text-[#E85D04] shrink-0 mt-[3px]" aria-hidden="true" />
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="text-white/95 hover:text-[#FF7A1A] no-underline transition-colors duration-200 break-all"
              >
                {BRAND_INFO.email}
              </a>
            </div>

            <div className="flex items-start gap-[10px] text-[14px] text-[#C9BEB4]">
              <MapPin className="w-[16px] h-[16px] text-[#E85D04] shrink-0 mt-[3px]" aria-hidden="true" />
              <span className="leading-[1.55]">{BRAND_INFO.officeAddress}</span>
            </div>

            <div className="pt-[8px]">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-[8px] px-[16px] py-[10px] rounded-[8px] bg-[#25D366] text-[#061522] font-semibold text-[13px] no-underline hover:brightness-105 hover:-translate-y-[1px] transition-[filter,transform] duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-[16px] h-[16px]" aria-hidden="true" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-[24px] flex items-center justify-between text-[13px] text-[#A89B90]">
          <p className="m-0">
            &copy; {year} {BRAND_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </div>
    </footer>
  );
}
