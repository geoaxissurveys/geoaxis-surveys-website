import React from "react";

interface LogoProps {
  className?: string;
  showText?: boolean;
  variant?: "horizontal" | "vertical";
}

// 1. High-Fidelity 3D GA Symbol (recreating the exact uploaded 3D logo using professional SVG shading)
export function GASymbol({ className = "h-12" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center shrink-0 ${className}`} id="ga-symbol-container">
      <svg
        viewBox="100 30 360 210"
        className="h-full w-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="GA Monogram Symbol"
      >
        <defs>
          {/* Red 3D Gradient for G */}
          <linearGradient id="ga-red-gradient-main" x1="0%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FF4D4D" /> {/* Vibrant bright red at the top */}
            <stop offset="30%" stopColor="#E53935" /> {/* Rich mid-tone red */}
            <stop offset="75%" stopColor="#B71C1C" /> {/* Deep shadow red */}
            <stop offset="100%" stopColor="#4A0000" /> {/* Dark gradient finish at bottom */}
          </linearGradient>

          {/* Silver/White Glossy Gradient for A */}
          <linearGradient id="ga-silver-gradient-main" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" /> {/* High-gloss white highlight */}
            <stop offset="25%" stopColor="#ECEFF1" />
            <stop offset="65%" stopColor="#CFD8DC" /> {/* Metallic silver-gray */}
            <stop offset="100%" stopColor="#78909C" /> {/* Steel shadow tone */}
          </linearGradient>

          {/* Chrome Bevel Gradient for A borders */}
          <linearGradient id="ga-chrome-bevel-main" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#546E7A" />
            <stop offset="25%" stopColor="#B0BEC5" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#CFD8DC" />
            <stop offset="100%" stopColor="#37474F" />
          </linearGradient>

          {/* Red G Bevel Outline */}
          <linearGradient id="ga-red-bevel-main" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF8A80" />
            <stop offset="60%" stopColor="#D32F2F" />
            <stop offset="100%" stopColor="#1A0000" />
          </linearGradient>

          {/* Realistic drop shadow for 3D depth */}
          <filter id="ga-drop-shadow-main" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="3" dy="5" stdDeviation="4.5" floodColor="#000000" floodOpacity="0.5" />
          </filter>
        </defs>

        {/* GA Monogram Group with 3D shadow */}
        <g id="GA-Monogram-Group" filter="url(#ga-drop-shadow-main)">
          {/* Stylized Red G with 3D Gradients and Bevels */}
          <path
            d="M 190 230 C 130 230 110 185 110 135 C 110 85 130 40 190 40 L 260 40 L 260 75 L 190 75 C 158 75 148 100 148 135 C 148 170 158 195 190 195 L 235 195 L 235 152 L 180 152 L 180 120 L 268 120 L 268 230 L 190 230 Z"
            fill="url(#ga-red-gradient-main)"
            stroke="url(#ga-red-bevel-main)"
            strokeWidth="1.8"
          />
          {/* Stylized Silver/White A with Glossy Gradient and Chrome Outlines */}
          <path
            d="M 275 230 L 340 40 L 388 40 L 453 230 L 402 230 L 391 190 L 315 190 L 304 230 L 275 230 Z M 324 158 L 382 158 L 353 72 L 324 158 Z"
            fill="url(#ga-silver-gradient-main)"
            stroke="url(#ga-chrome-bevel-main)"
            strokeWidth="1.8"
          />
          {/* Red bridge block accent in the A */}
          <path
            d="M 318 175 L 380 175 L 375 160 L 323 160 Z"
            fill="url(#ga-red-gradient-main)"
            stroke="url(#ga-red-bevel-main)"
            strokeWidth="0.8"
          />
        </g>
      </svg>
    </div>
  );
}

// 2. Existing GEOAXIS SURVEYS Wordmark (kept exactly unchanged visually, with its compass rose O)
export function Wordmark({ className = "h-12", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <div className={`inline-flex items-center justify-center shrink-0 ${className}`} id="geoaxis-wordmark-container">
      <svg
        viewBox="460 30 215 210"
        className="h-full w-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="GEOAXIS SURVEYS Wordmark"
      >
        {/* Text and Compass Group */}
        <g id="GEOAXIS-HorizontalText" className={color}>
          {/* GE */}
          <text
            x="510"
            y="125"
            fontFamily="'Space Grotesk', system-ui, sans-serif"
            fontWeight="900"
            fontSize="44"
            fill="#E53935"
            textAnchor="end"
            letterSpacing="1"
          >
            GE
          </text>

          {/* Compass O at center (548, 108) */}
          <g id="Compass-Rose-O">
            {/* Outer ticks */}
            <circle
              cx="548"
              cy="108"
              r="34"
              stroke="#E53935"
              strokeWidth="1.5"
              strokeDasharray="1 3"
              fill="none"
            />
            {/* Solid Ring */}
            <circle
              cx="548"
              cy="108"
              r="30"
              stroke="#E53935"
              strokeWidth="1.2"
              fill="none"
            />
            
            {/* Beveled Star Needles */}
            {/* North */}
            <path d="M 548 108 L 548 74 L 542 101 Z" fill="currentColor" />
            <path d="M 548 108 L 548 74 L 554 101 Z" fill="#E53935" />
            
            {/* South */}
            <path d="M 548 108 L 548 142 L 554 115 Z" fill="currentColor" />
            <path d="M 548 108 L 548 142 L 542 115 Z" fill="#E53935" />
            
            {/* East */}
            <path d="M 548 108 L 582 108 L 555 102 Z" fill="currentColor" />
            <path d="M 548 108 L 582 108 L 555 114 Z" fill="#E53935" />
            
            {/* West */}
            <path d="M 548 108 L 514 108 L 541 114 Z" fill="currentColor" />
            <path d="M 548 108 L 514 108 L 541 102 Z" fill="#E53935" />
            
            {/* Diagonals */}
            {/* NE */}
            <path d="M 548 108 L 565 91 L 551 105 Z" fill="currentColor" />
            <path d="M 548 108 L 565 91 L 561 97 Z" fill="#E53935" />
            {/* SE */}
            <path d="M 548 108 L 565 125 L 561 111 Z" fill="currentColor" />
            <path d="M 548 108 L 565 125 L 551 111 Z" fill="#E53935" />
            {/* SW */}
            <path d="M 548 108 L 531 125 L 545 111 Z" fill="currentColor" />
            <path d="M 548 108 L 531 125 L 535 119 Z" fill="#E53935" />
            {/* NW */}
            <path d="M 548 108 L 531 91 L 535 97 Z" fill="currentColor" />
            <path d="M 548 108 L 531 91 L 545 105 Z" fill="#E53935" />

            {/* Center Pin */}
            <circle
              cx="548"
              cy="108"
              r="3"
              fill="#E53935"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </g>

          {/* AXIS */}
          <text
            x="586"
            y="125"
            fontFamily="'Space Grotesk', system-ui, sans-serif"
            fontWeight="900"
            fontSize="44"
            fill="#E53935"
            textAnchor="start"
            letterSpacing="1"
          >
            AXIS
          </text>

          {/* —— SURVEYS —— */}
          <text
            x="567"
            y="166"
            fontFamily="'Space Grotesk', system-ui, sans-serif"
            fontWeight="800"
            fontSize="18"
            fill="currentColor"
            textAnchor="middle"
            letterSpacing="5"
          >
            SURVEYS
          </text>
          <line
            x1="465"
            y1="160"
            x2="515"
            y2="160"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="619"
            y1="160"
            x2="669"
            y2="160"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Tagline */}
          <text
            x="567"
            y="196"
            fontFamily="'Space Grotesk', system-ui, sans-serif"
            fontWeight="700"
            fontSize="8.5"
            fill="#E53935"
            textAnchor="middle"
            letterSpacing="2.5"
          >
            PRECISION IN EVERY POINT
          </text>
        </g>
      </svg>
    </div>
  );
}

// 3. Default Logo component (combines both subcomponents horizontally or vertically for easy drop-in usage)
export default function Logo({
  className = "h-12",
  showText = true,
  variant = "horizontal",
}: LogoProps) {
  // If showText is false, render only the iconic 3D GA Monogram
  if (!showText) {
    return <GASymbol className={className} />;
  }

  // If we render the complete logo stacked vertically (1:1 ratio)
  if (variant === "vertical") {
    return (
      <div className={`inline-flex flex-col items-center justify-center shrink-0 ${className}`} id="vertical-logo-group">
        <svg
          viewBox="80 20 400 450"
          className="h-full w-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Red 3D Gradient for G */}
            <linearGradient id="ga-red-gradient-vert" x1="0%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#FF4D4D" />
              <stop offset="30%" stopColor="#E53935" />
              <stop offset="75%" stopColor="#B71C1C" />
              <stop offset="100%" stopColor="#4A0000" />
            </linearGradient>

            {/* Silver/White Glossy Gradient for A */}
            <linearGradient id="ga-silver-gradient-vert" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="25%" stopColor="#ECEFF1" />
              <stop offset="65%" stopColor="#CFD8DC" />
              <stop offset="100%" stopColor="#78909C" />
            </linearGradient>

            {/* Chrome Bevel Gradient for outlines */}
            <linearGradient id="ga-chrome-bevel-vert" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#546E7A" />
              <stop offset="25%" stopColor="#B0BEC5" />
              <stop offset="50%" stopColor="#FFFFFF" />
              <stop offset="75%" stopColor="#CFD8DC" />
              <stop offset="100%" stopColor="#37474F" />
            </linearGradient>

            {/* Red G Bevel Outline */}
            <linearGradient id="ga-red-bevel-vert" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF8A80" />
              <stop offset="60%" stopColor="#D32F2F" />
              <stop offset="100%" stopColor="#1A0000" />
            </linearGradient>

            {/* Realistic drop shadow for 3D depth */}
            <filter id="ga-drop-shadow-vert" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="3" dy="5" stdDeviation="4.5" floodColor="#000000" floodOpacity="0.5" />
            </filter>
          </defs>

          {/* GA Monogram Group with 3D shadow */}
          <g id="GA-Monogram" filter="url(#ga-drop-shadow-vert)">
            {/* Stylized Red G */}
            <path
              d="M 190 230 C 130 230 110 185 110 135 C 110 85 130 40 190 40 L 260 40 L 260 75 L 190 75 C 158 75 148 100 148 135 C 148 170 158 195 190 195 L 235 195 L 235 152 L 180 152 L 180 120 L 268 120 L 268 230 L 190 230 Z"
              fill="url(#ga-red-gradient-vert)"
              stroke="url(#ga-red-bevel-vert)"
              strokeWidth="1.8"
            />
            {/* Stylized Silver/White A */}
            <path
              d="M 275 230 L 340 40 L 388 40 L 453 230 L 402 230 L 391 190 L 315 190 L 304 230 L 275 230 Z M 324 158 L 382 158 L 353 72 L 324 158 Z"
              fill="url(#ga-silver-gradient-vert)"
              stroke="url(#ga-chrome-bevel-vert)"
              strokeWidth="1.8"
            />
            {/* Red bridge block accent in the A */}
            <path
              d="M 318 175 L 380 175 L 375 160 L 323 160 Z"
              fill="url(#ga-red-gradient-vert)"
              stroke="url(#ga-red-bevel-vert)"
              strokeWidth="0.8"
            />
          </g>

          {/* GEOAXIS Text & Compass Rose in the Middle */}
          <g id="GEOAXIS-Main" className="text-white">
            {/* GE */}
            <text
              x="225"
              y="335"
              fontFamily="'Space Grotesk', system-ui, sans-serif"
              fontWeight="900"
              fontSize="54"
              fill="#E53935"
              textAnchor="end"
              letterSpacing="1"
            >
              GE
            </text>

            {/* Compass Rose representing the "O" */}
            <g id="Compass-Rose-O">
              {/* Outer Dial ticks */}
              <circle
                cx="281.5"
                cy="313"
                r="44"
                stroke="#E53935"
                strokeWidth="2"
                strokeDasharray="1 3"
                fill="none"
              />
              {/* Solid Dial Ring */}
              <circle
                cx="281.5"
                cy="313"
                r="39"
                stroke="#E53935"
                strokeWidth="1.5"
                fill="none"
              />
              
              {/* Beveled Needle Blocks */}
              {/* North Needle */}
              <path d="M 281.5 313 L 281.5 273 L 273 305 Z" fill="currentColor" />
              <path d="M 281.5 313 L 281.5 273 L 290 305 Z" fill="#E53935" />
              
              {/* South Needle */}
              <path d="M 281.5 313 L 281.5 353 L 290 321 Z" fill="currentColor" />
              <path d="M 281.5 313 L 281.5 353 L 273 321 Z" fill="#E53935" />
              
              {/* East Needle */}
              <path d="M 281.5 313 L 321.5 313 L 290 305 Z" fill="currentColor" />
              <path d="M 281.5 313 L 321.5 313 L 290 321 Z" fill="#E53935" />
              
              {/* West Needle */}
              <path d="M 281.5 313 L 241.5 313 L 273 321 Z" fill="currentColor" />
              <path d="M 281.5 313 L 241.5 313 L 273 305 Z" fill="#E53935" />
              
              {/* Secondary Diagonal Needles */}
              <path d="M 281.5 313 L 302 292.5 L 288.5 307 Z" fill="currentColor" />
              <path d="M 281.5 313 L 302 292.5 L 295.5 299 Z" fill="#E53935" />
              <path d="M 281.5 313 L 302 333.5 L 295.5 327 Z" fill="currentColor" />
              <path d="M 281.5 313 L 302 333.5 L 288.5 319 Z" fill="#E53935" />
              <path d="M 281.5 313 L 261 333.5 L 274.5 319 Z" fill="currentColor" />
              <path d="M 281.5 313 L 261 333.5 L 267.5 327 Z" fill="#E53935" />
              <path d="M 281.5 313 L 261 292.5 L 267.5 299 Z" fill="currentColor" />
              <path d="M 281.5 313 L 261 292.5 L 274.5 307 Z" fill="#E53935" />

              {/* Central Pivot Pin */}
              <circle
                cx="281.5"
                cy="313"
                r="4"
                fill="#E53935"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </g>

            {/* AXIS */}
            <text
              x="338"
              y="335"
              fontFamily="'Space Grotesk', system-ui, sans-serif"
              fontWeight="900"
              fontSize="54"
              fill="#E53935"
              textAnchor="start"
              letterSpacing="1"
            >
              AXIS
            </text>
          </g>

          {/* —— SURVEYS —— Section */}
          <g id="Surveys-Sub" className="text-white">
            <text
              x="281.5"
              y="402"
              fontFamily="'Space Grotesk', system-ui, sans-serif"
              fontWeight="800"
              fontSize="24"
              fill="currentColor"
              textAnchor="middle"
              letterSpacing="6"
            >
              SURVEYS
            </text>
            <line
              x1="95"
              y1="395"
              x2="205"
              y2="395"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="358"
              y1="395"
              x2="468"
              y2="395"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* Tagline Footer */}
          <text
            x="281.5"
            y="440"
            fontFamily="'Space Grotesk', system-ui, sans-serif"
            fontWeight="700"
            fontSize="12"
            fill="#E53935"
            textAnchor="middle"
            letterSpacing="4"
          >
            PRECISION IN EVERY POINT
          </text>
        </svg>
      </div>
    );
  }

  // Horizontal combined default view
  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`} id="horizontal-logo-group">
      <GASymbol className="h-full" />
      <Wordmark className="h-full text-white" />
    </div>
  );
}
