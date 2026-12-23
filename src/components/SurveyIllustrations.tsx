import React from "react";
import type { SchematicType } from "../data/siteData";

export function LeicaTotalStationIllustration() {
  return (
    <figure
      className="w-full bg-white/[0.05] backdrop-blur-xl rounded-[22px] border border-white/[0.11] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] m-0"
      aria-label="Technical schematic illustration of Leica TS03 R500 total station surveying setup"
    >
      <div className="px-[20px] py-[14px] bg-white/[0.02] border-b border-white/[0.11] flex items-center justify-between text-[13px]">
        <span className="font-semibold text-[#F5EFE9]">Leica TS03 R500 — Field Setup Diagram</span>
        <span className="text-[#A89B90]">Optical &amp; EDM Axis</span>
      </div>

      <div className="p-[24px] survey-grid-navy flex items-center justify-center bg-transparent">
        <svg
          viewBox="0 0 560 320"
          className="w-full max-w-[520px] h-auto"
          role="img"
          aria-label="Vector schematic of a total station on a tripod measuring to a target prism over a survey benchmark"
        >
          {/* Ground datum line */}
          <line x1="24" y1="276" x2="536" y2="276" stroke="#C4D0DC" strokeWidth="1.5" />
          <line x1="24" y1="284" x2="536" y2="284" stroke="rgba(255,255,255,0.12)" strokeWidth="4" />

          {/* Tripod legs */}
          <line x1="158" y1="154" x2="104" y2="276" stroke="#C4D0DC" strokeWidth="4" strokeLinecap="round" />
          <line x1="176" y1="154" x2="228" y2="276" stroke="#C4D0DC" strokeWidth="4" strokeLinecap="round" />
          <line x1="167" y1="154" x2="167" y2="270" stroke="#8FA3B8" strokeWidth="2.5" strokeDasharray="4 4" />

          {/* Tripod head plate */}
          <rect x="140" y="142" width="54" height="12" rx="4" fill="#102B42" stroke="#C4D0DC" strokeWidth="1.2" />

          {/* Tribrach */}
          <rect x="148" y="130" width="38" height="12" rx="3" fill="#8FA3B8" />

          {/* Total Station Alidade / Body */}
          <rect x="144" y="72" width="46" height="58" rx="8" fill="#102B42" stroke="#FFFFFF" strokeWidth="1.8" />
          {/* Display screen panel */}
          <rect x="152" y="96" width="20" height="24" rx="2" fill="#061522" stroke="#8FA3B8" strokeWidth="1" />
          {/* Telescope housing */}
          <rect x="136" y="80" width="66" height="16" rx="4" fill="#E85D04" stroke="#FFFFFF" strokeWidth="1.2" />
          {/* Handle */}
          <path d="M 150 72 L 150 58 Q 167 52 184 58 L 184 72" fill="none" stroke="#FFFFFF" strokeWidth="3" />

          {/* Plumb point benchmark */}
          <polygon points="167,270 160,282 174,282" fill="#E85D04" />
          <text x="167" y="304" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            Station Benchmark (HI)
          </text>

          {/* Horizontal reference line & EDM beam */}
          <line
            x1="202"
            y1="88"
            x2="450"
            y2="88"
            stroke="#8FA3B8"
            strokeWidth="1.2"
            strokeDasharray="5 5"
          />
          <line
            x1="202"
            y1="88"
            x2="452"
            y2="132"
            stroke="#FF7A1A"
            strokeWidth="2.2"
          />

          {/* Angle arc */}
          <path d="M 272 88 A 70 70 0 0 1 271 100" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="284" y="97" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            Vertical Angle (α)
          </text>
          <text x="328" y="128" fill="#FF7A1A" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            EDM Sight Line (Slope Distance)
          </text>

          {/* Target prism pole */}
          <line x1="454" y1="146" x2="454" y2="276" stroke="#FFFFFF" strokeWidth="3" />
          <polygon points="454,118 468,132 454,146 440,132" fill="#F4A261" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="454" cy="132" r="4" fill="#061522" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Target ground point */}
          <circle cx="454" cy="276" r="5" fill="#E85D04" />
          <text x="454" y="304" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            Target Point (E, N, RL)
          </text>
        </svg>
      </div>

      <figcaption className="px-[20px] py-[12px] bg-white/[0.02] border-t border-white/[0.11] text-[13px] text-[#A89B90]">
        Schematic diagram illustrating station setup, EDM sight vector, and coordinate capture workflow.
      </figcaption>
    </figure>
  );
}

export function ProjectBlueprintSchematic({ type, title }: { type: SchematicType; title: string }) {
  return (
    <div className="w-full aspect-[16/10] bg-white/[0.02] border-b border-white/[0.11] p-[16px] flex items-center justify-center survey-grid-navy">
      <svg
        viewBox="0 0 360 200"
        className="w-full h-full"
        role="img"
        aria-label={`${title} technical schematic diagram`}
      >
        <rect
          x="10"
          y="10"
          width="340"
          height="180"
          rx="6"
          fill="#061522"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.5"
        />

        {type === "topographical" && (
          <g>
            <path d="M 24 148 Q 115 112 195 130 T 336 96" fill="none" stroke="#F4A261" strokeWidth="1.8" />
            <path d="M 24 110 Q 125 78 210 92 T 336 60" fill="none" stroke="#8FA3B8" strokeWidth="1.4" strokeDasharray="4 4" />
            <rect x="78" y="64" width="66" height="42" fill="#0D2235" stroke="#FFFFFF" strokeWidth="1.6" />
            <rect x="218" y="108" width="54" height="34" fill="#0D2235" stroke="#FFFFFF" strokeWidth="1.6" />
            <circle cx="176" cy="56" r="10" fill="none" stroke="#8FA3B8" strokeWidth="1.5" />
            <circle cx="176" cy="56" r="3" fill="#E85D04" />
            <text x="26" y="34" fill="#8FA3B8" fontSize="10" fontFamily="Inter, sans-serif">TOPO FEATURE LAYER</text>
          </g>
        )}

        {type === "layout" && (
          <g>
            {[60, 120, 180, 240, 300].map((x) => (
              <line key={x} x1={x} y1="28" x2={x} y2="172" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
            ))}
            {[50, 100, 150].map((y) => (
              <line key={y} x1="36" y1={y} x2="324" y2={y} stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
            ))}
            {[60, 120, 180, 240, 300].map((x) =>
              [50, 100, 150].map((y) => (
                <rect
                  key={`${x}-${y}`}
                  x={x - 6}
                  y={y - 6}
                  width="12"
                  height="12"
                  fill="#102B42"
                  stroke="#E85D04"
                  strokeWidth="1.5"
                />
              ))
            )}
            <text x="26" y="34" fill="#8FA3B8" fontSize="10" fontFamily="Inter, sans-serif">COLUMN GRID STAKEOUT</text>
          </g>
        )}

        {type === "contour" && (
          <g>
            <ellipse cx="180" cy="108" rx="126" ry="58" fill="none" stroke="#8FA3B8" strokeOpacity="0.35" strokeWidth="1.4" />
            <ellipse cx="184" cy="106" rx="92" ry="42" fill="none" stroke="#8FA3B8" strokeOpacity="0.65" strokeWidth="1.5" />
            <ellipse cx="188" cy="104" rx="58" ry="26" fill="none" stroke="#E85D04" strokeWidth="1.8" />
            <ellipse cx="190" cy="103" rx="24" ry="11" fill="#E85D04" fillOpacity="0.24" stroke="#FF7A1A" strokeWidth="1.5" />
            <text x="26" y="34" fill="#8FA3B8" fontSize="10" fontFamily="Inter, sans-serif">RL CONTOUR INTERVALS</text>
          </g>
        )}

        {type === "boundary" && (
          <g>
            <polygon
              points="76,154 96,54 274,46 296,144"
              fill="#0D2235"
              stroke="#FFFFFF"
              strokeWidth="1.8"
            />
            {[
              [76, 154, "P1"],
              [96, 54, "P2"],
              [274, 46, "P3"],
              [296, 144, "P4"],
            ].map(([x, y, label]) => (
              <g key={String(label)}>
                <circle cx={Number(x)} cy={Number(y)} r="5" fill="#E85D04" />
                <text x={Number(x) + 8} y={Number(y) - 6} fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
                  {label}
                </text>
              </g>
            ))}
            <line x1="76" y1="154" x2="274" y2="46" stroke="#8FA3B8" strokeDasharray="4 4" strokeWidth="1.2" />
            <text x="26" y="34" fill="#8FA3B8" fontSize="10" fontFamily="Inter, sans-serif">PARCEL PERIMETER CHECK</text>
          </g>
        )}

        {type === "total-station" && (
          <g>
            <polygon points="72,148 184,48 292,138" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
            <line x1="184" y1="48" x2="184" y2="144" stroke="#E85D04" strokeDasharray="4 4" strokeWidth="1.5" />
            {[
              [72, 148, "STN A"],
              [184, 48, "STN B"],
              [292, 138, "STN C"],
            ].map(([x, y, lbl]) => (
              <g key={String(lbl)}>
                <polygon
                  points={`${Number(x)},${Number(y) - 7} ${Number(x) - 6},${Number(y) + 5} ${Number(x) + 6},${Number(y) + 5}`}
                  fill="#E85D04"
                />
                <text x={Number(x) + 10} y={Number(y) + 4} fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
                  {lbl}
                </text>
              </g>
            ))}
            <text x="26" y="34" fill="#8FA3B8" fontSize="10" fontFamily="Inter, sans-serif">CLOSED CONTROL TRAVERSE</text>
          </g>
        )}

        {type === "as-built" && (
          <g>
            <rect x="74" y="54" width="212" height="96" fill="none" stroke="#8FA3B8" strokeWidth="1.5" strokeDasharray="5 4" />
            <rect x="78" y="57" width="206" height="91" fill="#0D2235" fillOpacity="0.8" stroke="#FFFFFF" strokeWidth="1.8" />
            <line x1="180" y1="57" x2="180" y2="148" stroke="#E85D04" strokeWidth="1.5" />
            <circle cx="78" cy="57" r="4" fill="#E85D04" />
            <circle cx="284" cy="148" r="4" fill="#E85D04" />
            <text x="26" y="34" fill="#8FA3B8" fontSize="10" fontFamily="Inter, sans-serif">DESIGN VS AS-BUILT OVERLAY</text>
          </g>
        )}
      </svg>
    </div>
  );
}
