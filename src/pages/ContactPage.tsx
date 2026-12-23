import React from "react";
import { useSearchParams } from "react-router-dom";
import ContactFormSection from "../components/ContactFormSection";
import { CinematicPageHero } from "../components/ui/Primitives";
import imgContactHero from "../assets/images/about_site_measurement_1795795223946.jpg";

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") || undefined;

  return (
    <div className="bg-transparent text-[#F5EFE9]">
      {/* Cinematic Dark Page Hero */}
      <CinematicPageHero
        eyebrow="CONTACT & QUOTATION"
        title="Schedule Your Land Survey or Request a Technical Quote"
        description="Submit your site details below or start a direct WhatsApp enquiry. Our surveying team reviews every request and follows up with mobilization availability and deliverable scope."
        backgroundImage={imgContactHero}
        backgroundAlt="Land surveyor verifying site coordinates and survey boundary measurements in the field"
      />

      {/* Main Dark Quotation Form & Direct Contact Info */}
      <ContactFormSection initialService={initialService} compactHeader showConnectWithUs />
    </div>
  );
}
