import React, { useState, useMemo } from "react";
import { RotateCcw, ArrowRight } from "lucide-react";
import { Button, ButtonLink } from "./ui/Primitives";

type CalculatorTab = "distance" | "elevation" | "slope";

type DistanceUnit = "m" | "ft" | "km" | "mi" | "yd" | "chain" | "link";
type AreaUnit = "sqm" | "sqft" | "acre" | "hectare" | "gunta" | "cent";

const DISTANCE_TO_METERS: Record<DistanceUnit, number> = {
  m: 1,
  ft: 0.3048,
  km: 1000,
  mi: 1609.344,
  yd: 0.9144,
  chain: 20.1168,
  link: 0.201168,
};

const DISTANCE_LABELS: Record<DistanceUnit, string> = {
  m: "Meters (m)",
  ft: "Feet (ft)",
  km: "Kilometers (km)",
  mi: "Miles (mi)",
  yd: "Yards (yd)",
  chain: "Gunter's Chains (ch)",
  link: "Links (lk)",
};

const AREA_TO_SQM: Record<AreaUnit, number> = {
  sqm: 1,
  sqft: 0.09290304,
  acre: 4046.8564224,
  hectare: 10000,
  gunta: 101.17141056,
  cent: 40.468564224,
};

const AREA_LABELS: Record<AreaUnit, string> = {
  sqm: "Square Meters (sq.m)",
  sqft: "Square Feet (sq.ft)",
  acre: "Acres",
  hectare: "Hectares (ha)",
  gunta: "Gunta (Indian survey unit)",
  cent: "Cents",
};

function formatNum(value: number, decimals = 4): string {
  if (!Number.isFinite(value)) return "—";
  const rounded = Number(value.toFixed(decimals));
  return rounded.toLocaleString("en-IN", {
    minimumFractionDigits: decimals <= 3 ? decimals : 2,
    maximumFractionDigits: decimals,
  });
}

export default function SurveyCalculator() {
  const [activeTab, setActiveTab] = useState<CalculatorTab>("distance");

  // Distance & Area converter state
  const [distValue, setDistValue] = useState("100");
  const [distUnit, setDistUnit] = useState<DistanceUnit>("m");
  const [areaValue, setAreaValue] = useState("1");
  const [areaUnit, setAreaUnit] = useState<AreaUnit>("acre");

  // Elevation & RL state (Height of Instrument method)
  const [bmRl, setBmRl] = useState("100.000");
  const [backsight, setBacksight] = useState("1.450");
  const [foresight, setForesight] = useState("2.120");
  const [horizontalRun, setHorizontalRun] = useState("50");

  // Slope reduction state
  const [slopeDist, setSlopeDist] = useState("85.50");
  const [verticalAngleDeg, setVerticalAngleDeg] = useState("6.5");

  const distanceResults = useMemo(() => {
    const raw = parseFloat(distValue);
    if (!Number.isFinite(raw) || raw < 0) return null;
    const meters = raw * DISTANCE_TO_METERS[distUnit];
    return (Object.keys(DISTANCE_TO_METERS) as DistanceUnit[]).map((unit) => ({
      unit,
      label: DISTANCE_LABELS[unit],
      value: meters / DISTANCE_TO_METERS[unit],
    }));
  }, [distValue, distUnit]);

  const areaResults = useMemo(() => {
    const raw = parseFloat(areaValue);
    if (!Number.isFinite(raw) || raw < 0) return null;
    const sqm = raw * AREA_TO_SQM[areaUnit];
    return (Object.keys(AREA_TO_SQM) as AreaUnit[]).map((unit) => ({
      unit,
      label: AREA_LABELS[unit],
      value: sqm / AREA_TO_SQM[unit],
    }));
  }, [areaValue, areaUnit]);

  const elevationResult = useMemo(() => {
    const bm = parseFloat(bmRl);
    const bs = parseFloat(backsight);
    const fs = parseFloat(foresight);
    const run = parseFloat(horizontalRun);
    if (!Number.isFinite(bm) || !Number.isFinite(bs) || !Number.isFinite(fs)) {
      return null;
    }
    const hi = bm + bs;
    const newRl = hi - fs;
    const deltaH = newRl - bm;
    const slopePercent = Number.isFinite(run) && run > 0 ? (deltaH / run) * 100 : null;
    return { hi, newRl, deltaH, slopePercent };
  }, [bmRl, backsight, foresight, horizontalRun]);

  const slopeResult = useMemo(() => {
    const sd = parseFloat(slopeDist);
    const angle = parseFloat(verticalAngleDeg);
    if (!Number.isFinite(sd) || sd < 0 || !Number.isFinite(angle) || angle < -89.9 || angle > 89.9) {
      return null;
    }
    const rad = (angle * Math.PI) / 180;
    const hd = sd * Math.cos(rad);
    const vd = sd * Math.sin(rad);
    const grade = hd !== 0 ? (vd / hd) * 100 : 0;
    return { hd, vd, grade };
  }, [slopeDist, verticalAngleDeg]);

  const handleReset = () => {
    if (activeTab === "distance") {
      setDistValue("100");
      setDistUnit("m");
      setAreaValue("1");
      setAreaUnit("acre");
    } else if (activeTab === "elevation") {
      setBmRl("100.000");
      setBacksight("1.450");
      setForesight("2.120");
      setHorizontalRun("50");
    } else {
      setSlopeDist("85.50");
      setVerticalAngleDeg("6.5");
    }
  };

  const inputClasses =
    "w-full min-h-[44px] px-[14px] py-[10px] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-[var(--primary)] text-[14px] tabular-nums transition-colors duration-200 focus:border-[var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

  return (
    <div className="bg-[var(--bg)] rounded-[var(--radius-md)] border border-[var(--border)] shadow-[var(--shadow-sm)] overflow-hidden">
      {/* Tab Controls */}
      <div className="p-[16px] sm:p-[20px] bg-[var(--bg-alt)] border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-[16px]">
        <div
          role="tablist"
          aria-label="Surveying calculation tools"
          className="inline-flex flex-wrap gap-[8px]"
        >
          {[
            { id: "distance" as const, label: "Distance & Area Converter" },
            { id: "elevation" as const, label: "Elevation & RL Calculator" },
            { id: "slope" as const, label: "Slope Reduction" },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={active}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`px-[16px] py-[10px] rounded-[var(--radius-sm)] text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 min-h-[40px] ${
                  active
                    ? "bg-[var(--primary)] text-[var(--bg)]"
                    : "bg-[var(--bg)] text-[var(--text-muted)] border border-[var(--border)] hover:text-[var(--primary)] hover:border-[var(--primary)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleReset}
          aria-label="Reset current calculator values to defaults"
        >
          <RotateCcw className="w-[14px] h-[14px]" aria-hidden="true" />
          Reset Values
        </Button>
      </div>

      {/* Tab 1: Distance & Area Conversion */}
      {activeTab === "distance" && (
        <div
          role="tabpanel"
          id="panel-distance"
          aria-labelledby="tab-distance"
          className="p-[20px] sm:p-[32px] grid grid-cols-1 lg:grid-cols-2 gap-[32px]"
        >
          {/* Linear Distance Converter */}
          <div className="flex flex-col gap-[16px]">
            <div>
              <h3 className="font-editorial text-[20px] font-semibold text-[var(--primary)]">
                Linear Distance Conversion
              </h3>
              <p className="text-[13px] text-[var(--text-muted)] mt-[4px]">
                Convert linear site measurements between metric, imperial, and traditional chain/link units.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="calc-dist-value" className="text-[13px] font-medium text-[var(--primary)]">
                  Measured Distance
                </label>
                <input
                  id="calc-dist-value"
                  type="number"
                  min="0"
                  step="any"
                  value={distValue}
                  onChange={(e) => setDistValue(e.target.value)}
                  className={inputClasses}
                />
              </div>

              <div className="flex flex-col gap-[6px]">
                <label htmlFor="calc-dist-unit" className="text-[13px] font-medium text-[var(--primary)]">
                  Input Unit
                </label>
                <select
                  id="calc-dist-unit"
                  value={distUnit}
                  onChange={(e) => setDistUnit(e.target.value as DistanceUnit)}
                  className={inputClasses}
                >
                  {(Object.keys(DISTANCE_LABELS) as DistanceUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {DISTANCE_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="border border-[var(--border)] rounded-[var(--radius-sm)] overflow-hidden">
              <table className="w-full border-collapse text-left text-[13px]">
                <thead className="bg-[var(--bg-alt)] border-b border-[var(--border)]">
                  <tr>
                    <th className="py-[10px] px-[14px] font-semibold text-[var(--primary)]">Unit</th>
                    <th className="py-[10px] px-[14px] font-semibold text-[var(--primary)] text-right">
                      Equivalent Value
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {distanceResults ? (
                    distanceResults.map((row) => (
                      <tr
                        key={row.unit}
                        className={row.unit === distUnit ? "bg-[var(--bg-alt)]/60 font-semibold" : ""}
                      >
                        <td className="py-[8px] px-[14px] text-[var(--text-muted)]">{row.label}</td>
                        <td className="py-[8px] px-[14px] text-[var(--primary)] text-right tabular-nums">
                          {formatNum(row.value, 4)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={2} className="py-[14px] px-[14px] text-[var(--accent-hover)]">
                        Enter a non-negative numeric distance to compute conversions.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Land Area Converter */}
          <div className="flex flex-col gap-[16px]">
            <div>
              <h3 className="font-editorial text-[20px] font-semibold text-[var(--primary)]">
                Land Area Conversion
              </h3>
              <p className="text-[13px] text-[var(--text-muted)] mt-[4px]">
                Convert parcel sizes across metric, imperial, and standard Indian survey units (Gunta, Cents).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="calc-area-value" className="text-[13px] font-medium text-[var(--primary)]">
                  Parcel Area
                </label>
                <input
                  id="calc-area-value"
                  type="number"
                  min="0"
                  step="any"
                  value={areaValue}
                  onChange={(e) => setAreaValue(e.target.value)}
                  className={inputClasses}
                />
              </div>

              <div className="flex flex-col gap-[6px]">
                <label htmlFor="calc-area-unit" className="text-[13px] font-medium text-[var(--primary)]">
                  Input Unit
                </label>
                <select
                  id="calc-area-unit"
                  value={areaUnit}
                  onChange={(e) => setAreaUnit(e.target.value as AreaUnit)}
                  className={inputClasses}
                >
                  {(Object.keys(AREA_LABELS) as AreaUnit[]).map((u) => (
                    <option key={u} value={u}>
                      {AREA_LABELS[u]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="border border-[var(--border)] rounded-[var(--radius-sm)] overflow-hidden">
              <table className="w-full border-collapse text-left text-[13px]">
                <thead className="bg-[var(--bg-alt)] border-b border-[var(--border)]">
                  <tr>
                    <th className="py-[10px] px-[14px] font-semibold text-[var(--primary)]">Area Unit</th>
                    <th className="py-[10px] px-[14px] font-semibold text-[var(--primary)] text-right">
                      Equivalent Area
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {areaResults ? (
                    areaResults.map((row) => (
                      <tr
                        key={row.unit}
                        className={row.unit === areaUnit ? "bg-[var(--bg-alt)]/60 font-semibold" : ""}
                      >
                        <td className="py-[8px] px-[14px] text-[var(--text-muted)]">{row.label}</td>
                        <td className="py-[8px] px-[14px] text-[var(--primary)] text-right tabular-nums">
                          {formatNum(row.value, 4)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={2} className="py-[14px] px-[14px] text-[var(--accent-hover)]">
                        Enter a non-negative parcel area to compute conversions.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Elevation & Reduced Level (RL) */}
      {activeTab === "elevation" && (
        <div
          role="tabpanel"
          id="panel-elevation"
          aria-labelledby="tab-elevation"
          className="p-[20px] sm:p-[32px] grid grid-cols-1 lg:grid-cols-12 gap-[32px]"
        >
          <div className="lg:col-span-7 flex flex-col gap-[16px]">
            <div>
              <h3 className="font-editorial text-[20px] font-semibold text-[var(--primary)]">
                Reduced Level (RL) — Height of Instrument Method
              </h3>
              <p className="text-[13px] text-[var(--text-muted)] mt-[4px]">
                Calculate Height of Instrument (HI), new station Reduced Level (RL), and ground elevation change from standard leveling staff readings.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="rl-bm" className="text-[13px] font-medium text-[var(--primary)]">
                  Known Benchmark RL (m)
                </label>
                <input
                  id="rl-bm"
                  type="number"
                  step="0.001"
                  value={bmRl}
                  onChange={(e) => setBmRl(e.target.value)}
                  className={inputClasses}
                />
              </div>

              <div className="flex flex-col gap-[6px]">
                <label htmlFor="rl-bs" className="text-[13px] font-medium text-[var(--primary)]">
                  Backsight Reading — BS (m)
                </label>
                <input
                  id="rl-bs"
                  type="number"
                  step="0.001"
                  value={backsight}
                  onChange={(e) => setBacksight(e.target.value)}
                  className={inputClasses}
                />
              </div>

              <div className="flex flex-col gap-[6px]">
                <label htmlFor="rl-fs" className="text-[13px] font-medium text-[var(--primary)]">
                  Foresight / Intermediate Sight — FS (m)
                </label>
                <input
                  id="rl-fs"
                  type="number"
                  step="0.001"
                  value={foresight}
                  onChange={(e) => setForesight(e.target.value)}
                  className={inputClasses}
                />
              </div>

              <div className="flex flex-col gap-[6px]">
                <label htmlFor="rl-run" className="text-[13px] font-medium text-[var(--primary)]">
                  Horizontal Distance (m, optional for slope)
                </label>
                <input
                  id="rl-run"
                  type="number"
                  min="0"
                  step="0.1"
                  value={horizontalRun}
                  onChange={(e) => setHorizontalRun(e.target.value)}
                  className={inputClasses}
                />
              </div>
            </div>

            {elevationResult ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] pt-[6px]">
                <div className="p-[16px] rounded-[var(--radius-sm)] bg-[var(--bg-alt)] border border-[var(--border)]">
                  <p className="text-[12px] text-[var(--text-muted)] m-0">Height of Instrument (HI)</p>
                  <p className="text-[20px] font-bold text-[var(--primary)] tabular-nums mt-[4px] mb-0">
                    {formatNum(elevationResult.hi, 3)} m
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] mt-[4px] mb-0">BM RL + BS</p>
                </div>

                <div className="p-[16px] rounded-[var(--radius-sm)] bg-[var(--primary)] text-[var(--bg)]">
                  <p className="text-[12px] text-[var(--bg-alt)]/80 m-0">New Station RL</p>
                  <p className="text-[20px] font-bold text-[var(--bg)] tabular-nums mt-[4px] mb-0">
                    {formatNum(elevationResult.newRl, 3)} m
                  </p>
                  <p className="text-[11px] text-[var(--color-6)] mt-[4px] mb-0">HI − FS</p>
                </div>

                <div className="p-[16px] rounded-[var(--radius-sm)] bg-[var(--bg-alt)] border border-[var(--border)]">
                  <p className="text-[12px] text-[var(--text-muted)] m-0">Elevation Change (ΔH)</p>
                  <p className="text-[20px] font-bold text-[var(--primary)] tabular-nums mt-[4px] mb-0">
                    {elevationResult.deltaH >= 0 ? "+" : ""}
                    {formatNum(elevationResult.deltaH, 3)} m
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] mt-[4px] mb-0">
                    {elevationResult.slopePercent !== null
                      ? `Grade: ${formatNum(elevationResult.slopePercent, 2)}%`
                      : elevationResult.deltaH >= 0
                        ? "Rise from BM"
                        : "Fall from BM"}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-[13px] text-[var(--accent-hover)]">
                Enter valid numeric values for Benchmark RL, Backsight, and Foresight.
              </p>
            )}
          </div>

          {/* Elevation & RL Reference Information */}
          <div className="lg:col-span-5 p-[20px] rounded-[var(--radius-sm)] bg-[var(--bg-alt)] border border-[var(--border)] flex flex-col justify-between gap-[16px]">
            <div>
              <h4 className="font-editorial text-[18px] font-semibold text-[var(--primary)] mb-[10px]">
                Understanding Elevation &amp; Reduced Level (RL)
              </h4>
              <dl className="flex flex-col gap-[12px] m-0 text-[13px]">
                <div>
                  <dt className="font-semibold text-[var(--primary)]">Reduced Level (RL)</dt>
                  <dd className="text-[var(--text-muted)] m-0 mt-[2px]">
                    The vertical elevation of a survey point measured relative to a chosen reference datum such as Mean Sea Level (MSL) or an assumed site datum (e.g., 100.000 m).
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--primary)]">Bench Mark (BM / TBM)</dt>
                  <dd className="text-[var(--text-muted)] m-0 mt-[2px]">
                    A fixed permanent or temporary reference point with a known RL used to anchor all level transfers across the construction site.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[var(--primary)]">Backsight (BS) &amp; Foresight (FS)</dt>
                  <dd className="text-[var(--text-muted)] m-0 mt-[2px]">
                    BS is the first staff observation on a known BM to find Height of Instrument (HI). FS/IS readings determine elevations of unknown ground or structural points.
                  </dd>
                </div>
              </dl>
            </div>
            <p className="text-[12px] text-[var(--text-muted)] m-0 pt-[12px] border-t border-[var(--border)]">
              For engineering execution, all field RL transfers should be closed back onto a verified benchmark.
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Slope Reduction */}
      {activeTab === "slope" && (
        <div
          role="tabpanel"
          id="panel-slope"
          aria-labelledby="tab-slope"
          className="p-[20px] sm:p-[32px] grid grid-cols-1 lg:grid-cols-12 gap-[32px]"
        >
          <div className="lg:col-span-7 flex flex-col gap-[16px]">
            <div>
              <h3 className="font-editorial text-[20px] font-semibold text-[var(--primary)]">
                Slope Distance to Horizontal &amp; Vertical Reduction
              </h3>
              <p className="text-[13px] text-[var(--text-muted)] mt-[4px]">
                Reduce inclined EDM slope distance and vertical elevation angle into planimetric horizontal distance and vertical elevation difference.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
              <div className="flex flex-col gap-[6px]">
                <label htmlFor="slope-dist" className="text-[13px] font-medium text-[var(--primary)]">
                  Slope Distance — SD (m)
                </label>
                <input
                  id="slope-dist"
                  type="number"
                  min="0"
                  step="0.01"
                  value={slopeDist}
                  onChange={(e) => setSlopeDist(e.target.value)}
                  className={inputClasses}
                />
              </div>

              <div className="flex flex-col gap-[6px]">
                <label htmlFor="slope-angle" className="text-[13px] font-medium text-[var(--primary)]">
                  Vertical Angle — α (degrees, −89° to +89°)
                </label>
                <input
                  id="slope-angle"
                  type="number"
                  min="-89"
                  max="89"
                  step="0.01"
                  value={verticalAngleDeg}
                  onChange={(e) => setVerticalAngleDeg(e.target.value)}
                  className={inputClasses}
                />
              </div>
            </div>

            {slopeResult ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] pt-[6px]">
                <div className="p-[16px] rounded-[var(--radius-sm)] bg-[var(--primary)] text-[var(--bg)]">
                  <p className="text-[12px] text-[var(--bg-alt)]/80 m-0">Horizontal Distance (HD)</p>
                  <p className="text-[20px] font-bold text-[var(--bg)] tabular-nums mt-[4px] mb-0">
                    {formatNum(slopeResult.hd, 3)} m
                  </p>
                  <p className="text-[11px] text-[var(--color-6)] mt-[4px] mb-0">SD × cos(α)</p>
                </div>

                <div className="p-[16px] rounded-[var(--radius-sm)] bg-[var(--bg-alt)] border border-[var(--border)]">
                  <p className="text-[12px] text-[var(--text-muted)] m-0">Vertical Difference (VD)</p>
                  <p className="text-[20px] font-bold text-[var(--primary)] tabular-nums mt-[4px] mb-0">
                    {slopeResult.vd >= 0 ? "+" : ""}
                    {formatNum(slopeResult.vd, 3)} m
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] mt-[4px] mb-0">SD × sin(α)</p>
                </div>

                <div className="p-[16px] rounded-[var(--radius-sm)] bg-[var(--bg-alt)] border border-[var(--border)]">
                  <p className="text-[12px] text-[var(--text-muted)] m-0">Equivalent Gradient</p>
                  <p className="text-[20px] font-bold text-[var(--primary)] tabular-nums mt-[4px] mb-0">
                    {formatNum(slopeResult.grade, 2)}%
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] mt-[4px] mb-0">tan(α) × 100</p>
                </div>
              </div>
            ) : (
              <p className="text-[13px] text-[var(--accent-hover)]">
                Enter a positive slope distance and an angle between −89° and +89°.
              </p>
            )}
          </div>

          <div className="lg:col-span-5 p-[20px] rounded-[var(--radius-sm)] bg-[var(--bg-alt)] border border-[var(--border)] flex flex-col justify-between gap-[16px]">
            <div>
              <h4 className="font-editorial text-[18px] font-semibold text-[var(--primary)] mb-[10px]">
                Need Certified Field Observations?
              </h4>
              <p className="text-[13px] text-[var(--text-muted)] leading-[1.6] m-0">
                This online utility supports quick engineering estimates. For certified site contours, RL benchmarks, and CAD deliverables measured with Leica TS03 R500 instrumentation, schedule a GeoAxis survey team.
              </p>
            </div>
            <div>
              <ButtonLink to="/contact?service=contour-survey" variant="primary" size="sm">
                Request Field Survey
                <ArrowRight className="w-[15px] h-[15px]" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
