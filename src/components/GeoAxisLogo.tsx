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
      : "h-[46px] sm:h-[50px] md:h-[44px] lg:h-[56px] w-auto";

  const wordmarkClasses =
    variant === "footer"
      ? "font-editorial text-[21px] sm:text-[23px] font-bold tracking-[-0.01em] text-white group-hover:text-[#FF7A1A] transition-colors duration-200 whitespace-nowrap"
      : "font-editorial text-[19px] sm:text-[21px] md:text-[18px] lg:text-[22px] font-bold tracking-[-0.01em] text-white group-hover:text-[#FF7A1A] transition-colors duration-200 whitespace-nowrap";

  return (
    <span className={`inline-flex items-center gap-[4px] shrink-0 ${className}`}>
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
