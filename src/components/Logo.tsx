import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "h-12", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="100 30 360 210"
        className="h-10 w-auto shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Modern GA Monogram Block */}
        <g id="GA-Monogram">
          {/* Stylized Red G */}
          <path
            d="M 190 230 C 130 230 110 185 110 135 C 110 85 130 40 190 40 L 260 40 L 260 75 L 190 75 C 158 75 148 100 148 135 C 148 170 158 195 190 195 L 235 195 L 235 152 L 180 152 L 180 120 L 268 120 L 268 230 L 190 230 Z"
            fill="#E53935"
          />
          {/* Stylized White/Silver A */}
          <path
            d="M 275 230 L 340 40 L 388 40 L 453 230 L 402 230 L 391 190 L 315 190 L 304 230 L 275 230 Z M 324 158 L 382 158 L 353 72 L 324 158 Z"
            fill="#FFFFFF"
          />
          {/* Red bridge block accent in the A */}
          <path
            d="M 318 175 L 380 175 L 375 160 L 323 160 Z"
            fill="#E53935"
          />
        </g>
      </svg>
      {showText && (
        <div className="flex flex-col select-none">
          <span className="font-sans text-lg sm:text-xl font-extrabold tracking-tight text-white leading-none">
            GEO<span className="text-[#E53935]">AXIS</span>
          </span>
          <span className="font-sans text-[9px] font-bold tracking-[0.3em] text-zinc-400 uppercase leading-none mt-1">
            Surveys
          </span>
        </div>
      )}
    </div>
  );
}
