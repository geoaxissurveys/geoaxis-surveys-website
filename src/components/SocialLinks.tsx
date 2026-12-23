import React from "react";
import { GEOAXIS_SOCIAL_LINKS, type SocialPlatformId } from "../config/socialLinks";

interface SocialLinksProps {
  variant?: "icons" | "labeled";
  className?: string;
}

function InstagramIcon({ className = "w-[18px] h-[18px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className = "w-[18px] h-[18px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M14.25 21v-7.95h2.68l.4-3.1h-3.08V7.97c0-.9.25-1.51 1.54-1.51h1.65V3.69c-.29-.04-1.26-.12-2.4-.12-2.38 0-4.01 1.45-4.01 4.12v2.26H8.35v3.1h2.68V21h3.22Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-[18px] h-[18px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.49C3.25 6.59 4.14 7.48 5.25 7.48C6.35 7.48 7.25 6.59 7.25 5.49C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.45 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function PlatformIcon({
  id,
  className,
}: {
  id: SocialPlatformId;
  className?: string;
}) {
  switch (id) {
    case "instagram":
      return <InstagramIcon className={className} />;
    case "facebook":
      return <FacebookIcon className={className} />;
    case "linkedin":
      return <LinkedInIcon className={className} />;
  }
}

const HOVER_BRAND_CLASSES: Record<SocialPlatformId, string> = {
  instagram:
    "hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:border-transparent hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_56px_rgba(0,0,0,0.5),0_0_0_1px_rgba(232,93,4,0.18)]",
  facebook:
    "hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_56px_rgba(0,0,0,0.5),0_0_0_1px_rgba(232,93,4,0.18)]",
  linkedin:
    "hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_56px_rgba(0,0,0,0.5),0_0_0_1px_rgba(232,93,4,0.18)]",
};

export default function SocialLinks({
  variant = "icons",
  className = "",
}: SocialLinksProps) {
  if (variant === "labeled") {
    return (
      <div className={`flex flex-wrap items-center gap-[10px] ${className}`}>
        {GEOAXIS_SOCIAL_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            className={`group inline-flex items-center gap-[9px] px-[14px] py-[10px] rounded-[14px] bg-transparent border border-white/[0.11] text-[#C9BEB4] text-[13.5px] font-medium no-underline transition-all duration-250 ease-out hover:scale-[1.04] hover:-translate-y-[1px] motion-reduce:hover:scale-100 motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A] ${HOVER_BRAND_CLASSES[item.id]}`}
          >
            <PlatformIcon
              id={item.id}
              className="w-[18px] h-[18px] shrink-0 transition-transform duration-250 group-hover:scale-110 motion-reduce:group-hover:scale-100"
            />
            <span>{item.name}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-[12px] ${className}`}>
      {GEOAXIS_SOCIAL_LINKS.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.ariaLabel}
          title={item.name}
          className={`group w-[40px] h-[40px] rounded-[14px] bg-white/[0.05] backdrop-blur-xl border border-white/[0.11] text-[#C9BEB4] flex items-center justify-center no-underline transition-all duration-250 ease-out hover:scale-110 hover:-translate-y-[2px] motion-reduce:hover:scale-100 motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A] ${HOVER_BRAND_CLASSES[item.id]}`}
        >
          <PlatformIcon
            id={item.id}
            className="w-[19px] h-[19px] transition-transform duration-250 group-hover:scale-105 motion-reduce:group-hover:scale-100"
          />
        </a>
      ))}
    </div>
  );
}
