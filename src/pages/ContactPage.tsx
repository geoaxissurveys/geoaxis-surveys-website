import React from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Calculator, ArrowRight } from "lucide-react";
import ContactFormSection from "../components/ContactFormSection";

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") || undefined;

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[var(--primary)] text-[var(--bg)] py-[64px] lg:py-[80px] survey-grid-navy">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px]">
          <div className="max-w-[760px]">
            <p className="text-[13px] font-semibold text-[var(--color-6)] mb-[10px]">
              Contact &amp; Quotation
            </p>
            <h1 className="font-editorial text-[36px] sm:text-[44px] font-bold text-[var(--bg)] leading-[1.15] m-0">
              Schedule Your Land Survey or Request a Technical Quote
            </h1>
            <p className="text-[16px] text-[var(--bg-alt)]/85 leading-[1.65] mt-[16px] mb-0">
              Submit your site details below or start a direct WhatsApp enquiry. Our surveying team reviews every request and follows up with mobilization availability and deliverable scope.
            </p>
          </div>
        </div>
      </section>

      {/* Main Quotation Form & Direct Contact Info */}
      <ContactFormSection initialService={initialService} compactHeader />

      {/* Quick Utility Cross-Link */}
      <section className="py-[48px] bg-[var(--bg)] border-t border-[var(--border)]">
        <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[20px]">
          <div className="flex items-start gap-[14px]">
            <div className="w-[44px] h-[44px] rounded-[var(--radius-sm)] bg-[var(--bg-alt)] border border-[var(--border)] flex items-center justify-center text-[var(--primary)] shrink-0">
              <Calculator className="w-[20px] h-[20px]" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-editorial text-[20px] font-semibold text-[var(--primary)] m-0">
                Need to convert parcel units or check RL levels first?
              </h2>
              <p className="text-[13px] text-[var(--text-muted)] mt-[4px] mb-0">
                Use our interactive surveying calculator for meters/feet/acres/gunta conversions and Height of Instrument RL calculations.
              </p>
            </div>
          </div>

          <Link
            to="/#calculator"
            className="inline-flex items-center gap-[8px] text-[14px] font-semibold text-[var(--primary)] hover:text-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0"
          >
            Open Surveying Calculator
            <ArrowRight className="w-[16px] h-[16px]" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
