import React from "react";
import type { SchematicType } from "../data/siteData";

export function HeroSurveySchematic() {
  return (
    <figure
      className="w-full h-full bg-[var(--primary)] rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden shadow-[var(--shadow-lg)] flex flex-col justify-between"
      aria-label="Geodetic topographic contour and total station traverse schematic"
    >
      <div className="px-[20px] py-[14px] border-b border-white/10 flex items-center justify-between text-[13px] text-[var(--bg-alt)]">
        <span className="font-medium">Geodetic Survey Control Plate</span>
        <span className="text-[var(--color-6)] tabular-nums font-medium">RL Datum · CAD Grid</span>
      </div>

      <div className="relative grow min-h-[280px] sm:min-h-[340px] flex items-center justify-center p-[20px] survey-grid-navy">
        <svg
          viewBox="0 0 600 380"
          className="w-full h-full max-h-[360px]"
          role="img"
          aria-label="Technical vector drawing illustrating contour intervals, traverse control stations, and total station sight lines"
        >
          {/* Coordinate grid framing */}
          <rect
            x="24"
            y="24"
            width="552"
            height="332"
            rx="8"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.18"
            strokeWidth="1"
          />

          {/* Topographic contour lines */}
          <path
            d="M 40 310 C 140 285, 220 265, 315 275 C 415 285, 495 250, 560 215"
            fill="none"
            stroke="#F4A261"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <path
            d="M 40 265 C 155 240, 235 205, 335 215 C 430 225, 495 190, 560 155"
            fill="none"
            stroke="#F4A261"
            strokeOpacity="0.72"
            strokeWidth="1.5"
          />
          <path
            d="M 55 210 C 165 180, 250 140, 355 155 C 445 168, 505 130, 560 100"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.35"
            strokeWidth="1.25"
            strokeDasharray="6 4"
          />
          <path
            d="M 95 140 C 195 110, 275 88, 370 102 C 455 114, 510 85, 550 64"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.25"
            strokeWidth="1.25"
          />

          {/* Closed traverse polygon */}
          <polygon
            points="135,280 285,112 475,148 425,295"
            fill="#134074"
            fillOpacity="0.45"
            stroke="#FFFFFF"
            strokeWidth="1.75"
          />

          {/* Total Station optical sight lines from Station T1 */}
          <line
            x1="135"
            y1="280"
            x2="475"
            y2="148"
            stroke="#E85D04"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <line
            x1="285"
            y1="112"
            x2="425"
            y2="295"
            stroke="#F4A261"
            strokeOpacity="0.65"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />

          {/* Control Stations */}
          {[
            { x: 135, y: 280, label: "TS-01 (BM)", rl: "RL 100.000 m" },
            { x: 285, y: 112, label: "CP-02", rl: "RL 102.450 m" },
            { x: 475, y: 148, label: "CP-03", rl: "RL 101.820 m" },
            { x: 425, y: 295, label: "CP-04", rl: "RL 99.640 m" },
          ].map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="10" fill="#0A2540" stroke="#E85D04" strokeWidth="2" />
              <circle cx={pt.x} cy={pt.y} r="3" fill="#FFFFFF" />
              <text
                x={pt.x + 14}
                y={pt.y - 6}
                fill="#FFFFFF"
                fontSize="11"
                fontFamily="Inter, sans-serif"
                fontWeight="600"
              >
                {pt.label}
              </text>
              <text
                x={pt.x + 14}
                y={pt.y + 9}
                fill="#F4A261"
                fontSize="10"
                fontFamily="Inter, sans-serif"
              >
                {pt.rl}
              </text>
            </g>
          ))}

          {/* North arrow */}
          <g transform="translate(525, 58)">
            <circle cx="0" cy="0" r="18" fill="#0A2540" stroke="#FFFFFF" strokeOpacity="0.35" />
            <path d="M 0 -12 L 5 6 L 0 2 L -5 6 Z" fill="#E85D04" />
            <text
              x="0"
              y="-15"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              N
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="px-[20px] py-[14px] border-t border-white/10 bg-[#134074]/40 flex flex-wrap items-center justify-between gap-[12px] text-[13px] text-[var(--bg-alt)]/90">
        <span>Illustrative CAD traverse &amp; contour diagram</span>
        <span className="text-[var(--color-6)]">DWG · DXF · PDF · CSV Outputs</span>
      </figcaption>
    </figure>
  );
}

export function LeicaTotalStationIllustration() {
  return (
    <figure
      className="w-full bg-[var(--bg)] rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden shadow-[var(--shadow-sm)]"
      aria-label="Technical schematic illustration of Leica TS03 R500 total station surveying setup"
    >
      <div className="px-[20px] py-[14px] bg-[var(--bg-alt)] border-b border-[var(--border)] flex items-center justify-between text-[13px]">
        <span className="font-semibold text-[var(--primary)]">Leica TS03 R500 — Field Setup Diagram</span>
        <span className="text-[var(--text-muted)]">Optical &amp; EDM Axis</span>
      </div>

      <div className="p-[24px] survey-grid-bg flex items-center justify-center">
        <svg
          viewBox="0 0 560 320"
          className="w-full max-w-[520px] h-auto"
          role="img"
          aria-label="Vector schematic of a total station on a tripod measuring to a target prism over a survey benchmark"
        >
          {/* Ground datum line */}
          <line x1="24" y1="276" x2="536" y2="276" stroke="#0A2540" strokeWidth="1.5" />
          <line x1="24" y1="284" x2="536" y2="284" stroke="#E2E8F0" strokeWidth="4" />

          {/* Tripod legs */}
          <line x1="158" y1="154" x2="104" y2="276" stroke="#0A2540" strokeWidth="4" strokeLinecap="round" />
          <line x1="176" y1="154" x2="228" y2="276" stroke="#0A2540" strokeWidth="4" strokeLinecap="round" />
          <line x1="167" y1="154" x2="167" y2="270" stroke="#134074" strokeWidth="2.5" strokeDasharray="4 4" />

          {/* Tripod head plate */}
          <rect x="140" y="142" width="54" height="12" rx="4" fill="#0A2540" />

          {/* Tribrach */}
          <rect x="148" y="130" width="38" height="12" rx="3" fill="#5C6370" />

          {/* Total Station Alidade / Body */}
          <rect x="144" y="72" width="46" height="58" rx="8" fill="#134074" stroke="#0A2540" strokeWidth="2" />
          {/* Display screen panel */}
          <rect x="152" y="96" width="20" height="24" rx="2" fill="#F4F7FB" />
          {/* Telescope housing */}
          <rect x="136" y="80" width="66" height="16" rx="4" fill="#E85D04" stroke="#0A2540" strokeWidth="1.5" />
          {/* Handle */}
          <path d="M 150 72 L 150 58 Q 167 52 184 58 L 184 72" fill="none" stroke="#0A2540" strokeWidth="3.5" />

          {/* Plumb point benchmark */}
          <polygon points="167,270 160,282 174,282" fill="#E85D04" />
          <text x="167" y="302" textAnchor="middle" fill="#0A2540" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            Station Benchmark (HI)
          </text>

          {/* Horizontal reference line & EDM beam */}
          <line
            x1="202"
            y1="88"
            x2="450"
            y2="88"
            stroke="#5C6370"
            strokeWidth="1.2"
            strokeDasharray="5 5"
          />
          <line
            x1="202"
            y1="88"
            x2="452"
            y2="132"
            stroke="#E85D04"
            strokeWidth="2"
          />

          {/* Angle arc */}
          <path d="M 272 88 A 70 70 0 0 1 271 100" fill="none" stroke="#0A2540" strokeWidth="1.5" />
          <text x="284" y="97" fill="#0A2540" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            Vertical Angle (α)
          </text>
          <text x="328" y="128" fill="#DC2F02" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            EDM Sight Line (Slope Distance)
          </text>

          {/* Target prism pole */}
          <line x1="454" y1="146" x2="454" y2="276" stroke="#0A2540" strokeWidth="3" />
          <polygon points="454,118 468,132 454,146 440,132" fill="#F4A261" stroke="#0A2540" strokeWidth="2" />
          <circle cx="454" cy="132" r="4" fill="#FFFFFF" stroke="#0A2540" strokeWidth="1.5" />

          {/* Target ground point */}
          <circle cx="454" cy="276" r="5" fill="#E85D04" />
          <text x="454" y="302" textAnchor="middle" fill="#0A2540" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
            Target Point (E, N, RL)
          </text>
        </svg>
      </div>

      <figcaption className="px-[20px] py-[12px] bg-[var(--bg-alt)] border-t border-[var(--border)] text-[13px] text-[var(--text-muted)]">
        Schematic diagram illustrating station setup, EDM sight vector, and coordinate capture workflow.
      </figcaption>
    </figure>
  );
}

export function ProjectBlueprintSchematic({ type, title }: { type: SchematicType; title: string }) {
  return (
    <div className="w-full aspect-[16/10] bg-[var(--bg-alt)] border-b border-[var(--border)] p-[16px] flex items-center justify-center survey-grid-bg">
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
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="1.5"
        />

        {type === "topographical" && (
          <g>
            <path d="M 24 148 Q 115 112 195 130 T 336 96" fill="none" stroke="#F4A261" strokeWidth="1.8" />
            <path d="M 24 110 Q 125 78 210 92 T 336 60" fill="none" stroke="#134074" strokeWidth="1.4" strokeDasharray="4 4" />
            <rect x="78" y="64" width="66" height="42" fill="#F4F7FB" stroke="#0A2540" strokeWidth="1.75" />
            <rect x="218" y="108" width="54" height="34" fill="#F4F7FB" stroke="#0A2540" strokeWidth="1.75" />
            <circle cx="176" cy="56" r="10" fill="none" stroke="#134074" strokeWidth="1.5" />
            <circle cx="176" cy="56" r="3" fill="#E85D04" />
            <text x="26" y="34" fill="#5C6370" fontSize="10" fontFamily="Inter, sans-serif">TOPO FEATURE LAYER</text>
          </g>
        )}

        {type === "layout" && (
          <g>
            {[60, 120, 180, 240, 300].map((x) => (
              <line key={x} x1={x} y1="28" x2={x} y2="172" stroke="#E2E8F0" strokeWidth="1.2" />
            ))}
            {[50, 100, 150].map((y) => (
              <line key={y} x1="36" y1={y} x2="324" y2={y} stroke="#E2E8F0" strokeWidth="1.2" />
            ))}
            {[60, 120, 180, 240, 300].map((x) =>
              [50, 100, 150].map((y) => (
                <rect
                  key={`${x}-${y}`}
                  x={x - 6}
                  y={y - 6}
                  width="12"
                  height="12"
                  fill="#0A2540"
                  stroke="#E85D04"
                  strokeWidth="1.5"
                />
              ))
            )}
            <text x="26" y="34" fill="#5C6370" fontSize="10" fontFamily="Inter, sans-serif">COLUMN GRID STAKEOUT</text>
          </g>
        )}

        {type === "contour" && (
          <g>
            <ellipse cx="180" cy="108" rx="126" ry="58" fill="none" stroke="#134074" strokeOpacity="0.35" strokeWidth="1.4" />
            <ellipse cx="184" cy="106" rx="92" ry="42" fill="none" stroke="#134074" strokeOpacity="0.6" strokeWidth="1.5" />
            <ellipse cx="188" cy="104" rx="58" ry="26" fill="none" stroke="#E85D04" strokeWidth="1.8" />
            <ellipse cx="190" cy="103" rx="24" ry="11" fill="#F4A261" fillOpacity="0.3" stroke="#E85D04" strokeWidth="1.5" />
            <text x="26" y="34" fill="#5C6370" fontSize="10" fontFamily="Inter, sans-serif">RL CONTOUR INTERVALS</text>
          </g>
        )}

        {type === "boundary" && (
          <g>
            <polygon
              points="76,154 96,54 274,46 296,144"
              fill="#F4F7FB"
              stroke="#0A2540"
              strokeWidth="2"
            />
            {[
              [76, 154, "P1"],
              [96, 54, "P2"],
              [274, 46, "P3"],
              [296, 144, "P4"],
            ].map(([x, y, label]) => (
              <g key={String(label)}>
                <circle cx={Number(x)} cy={Number(y)} r="5" fill="#E85D04" />
                <text x={Number(x) + 8} y={Number(y) - 6} fill="#0A2540" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
                  {label}
                </text>
              </g>
            ))}
            <line x1="76" y1="154" x2="274" y2="46" stroke="#134074" strokeDasharray="4 4" strokeWidth="1.2" />
            <text x="26" y="34" fill="#5C6370" fontSize="10" fontFamily="Inter, sans-serif">PARCEL PERIMETER CHECK</text>
          </g>
        )}

        {type === "total-station" && (
          <g>
            <polygon points="72,148 184,48 292,138" fill="none" stroke="#0A2540" strokeWidth="1.8" />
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
                <text x={Number(x) + 10} y={Number(y) + 4} fill="#0A2540" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
                  {lbl}
                </text>
              </g>
            ))}
            <text x="26" y="34" fill="#5C6370" fontSize="10" fontFamily="Inter, sans-serif">CLOSED CONTROL TRAVERSE</text>
          </g>
        )}

        {type === "as-built" && (
          <g>
            <rect x="74" y="54" width="212" height="96" fill="none" stroke="#134074" strokeWidth="1.5" strokeDasharray="5 4" />
            <rect x="78" y="57" width="206" height="91" fill="#F4F7FB" fillOpacity="0.6" stroke="#0A2540" strokeWidth="2" />
            <line x1="180" y1="57" x2="180" y2="148" stroke="#E85D04" strokeWidth="1.5" />
            <circle cx="78" cy="57" r="4" fill="#E85D04" />
            <circle cx="284" cy="148" r="4" fill="#E85D04" />
            <text x="26" y="34" fill="#5C6370" fontSize="10" fontFamily="Inter, sans-serif">DESIGN VS AS-BUILT OVERLAY</text>
          </g>
        )}
      </svg>
    </div>
  );
}
