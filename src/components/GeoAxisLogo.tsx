import React from "react";
import { BRAND_INFO } from "../data/siteData";

export const GEOAXIS_LOGO_SRC =
  "/assets/aistudio/ChatGPT_Image_Jul_5__2026__09_41_49_AM_fbaabbbf.png";

interface GeoAxisLogoProps {
  variant?: "header" | "footer";
  showWordmark?: boolean;
  className?: string;
}

export default function GeoAxisLogo({
  variant = "header",
  showWordmark = true,
  className = "",
}: GeoAxisLogoProps) {
  const imageSizeClasses =
    variant === "footer"
      ? "h-[56px] sm:h-[64px] w-auto"
      : "h-[42px] sm:h-[46px] md:h-[38px] lg:h-[48px] xl:h-[52px] w-auto";

  const wordmarkClasses =
    variant === "footer"
      ? "font-heading text-[20px] sm:text-[22px] font-bold leading-none tracking-[-0.02em] text-white group-hover:text-[#FF7A1A] transition-colors duration-250 whitespace-nowrap"
      : "font-heading text-[18px] sm:text-[19px] md:text-[16px] lg:text-[20px] xl:text-[21px] font-bold leading-none tracking-[-0.02em] text-[#14202B] group-hover:text-[#C2470A] transition-colors duration-250 whitespace-nowrap";

  return (
    <span className={`inline-flex items-center gap-[4px] lg:gap-[6px] shrink-0 ${className}`}>
      <img
        src={GEOAXIS_LOGO_SRC}
        alt="GeoAxis Surveys Logo"
        width={1536}
        height={1024}
        decoding="async"
        className={`${imageSizeClasses} object-contain shrink-0 block select-none`}
      />
      {showWordmark && <span className={wordmarkClasses}>{BRAND_INFO.name}</span>}
    </span>
  );
}
