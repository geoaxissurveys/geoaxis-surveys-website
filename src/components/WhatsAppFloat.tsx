import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { BRAND_INFO, buildWhatsAppUrl } from "../data/siteData";

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-[calc(90px+env(safe-area-inset-bottom,0px))] right-[22px] z-30 flex flex-col items-center gap-[12px]">
      <a
        href={BRAND_INFO.phoneHref}
        aria-label={`Call GeoAxis Surveys at ${BRAND_INFO.phoneDisplay}`}
        className="w-[48px] h-[48px] rounded-[var(--radius-full)] bg-white/[0.05] backdrop-blur-xl text-[#F5EFE9] border border-[#E85D04]/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] flex items-center justify-center hover:bg-[#E85D04] hover:border-[#FF7A1A] hover:scale-105 hover:shadow-[0_14px_32px_rgba(232,93,4,0.35)] transition-[background-color,border-color,transform,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
      >
        <Phone className="w-[20px] h-[20px]" aria-hidden="true" />
      </a>

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Start a WhatsApp enquiry with GeoAxis Surveys"
        className="w-[52px] h-[52px] rounded-[var(--radius-full)] bg-[#25D366] text-[#061522] border-2 border-[#1a0f09] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] flex items-center justify-center hover:scale-105 hover:brightness-105 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_56px_rgba(0,0,0,0.5),0_0_0_1px_rgba(232,93,4,0.18)] transition-[transform,filter,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
      >
        <MessageCircle className="w-[24px] h-[24px]" aria-hidden="true" />
      </a>
    </div>
  );
}
