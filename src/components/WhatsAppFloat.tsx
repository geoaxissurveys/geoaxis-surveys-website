import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../data/siteData";

export default function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Start a WhatsApp enquiry with GeoAxis Surveys"
      className="fixed bottom-[20px] right-[20px] z-30 w-[52px] h-[52px] rounded-[var(--radius-full)] bg-[var(--color-7)] text-[var(--primary)] shadow-[var(--shadow-md)] flex items-center justify-center hover:scale-105 hover:shadow-[var(--shadow-xl)] transition-[transform,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      <MessageCircle className="w-[24px] h-[24px]" aria-hidden="true" />
    </a>
  );
}
