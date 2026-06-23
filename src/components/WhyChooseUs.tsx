import { Target, Cpu, Users, Zap, ShieldCheck, HardHat, Compass } from "lucide-react";

interface BenefitItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  metric: string;
}

const BENEFITS: BenefitItem[] = [
  {
    id: "accuracy",
    title: "High Accuracy",
    subtitle: "Precision tolerances",
    description: "Sub-millimeter measurement consistency across angular and coordinate scopes, preventing costly layout re-works.",
    icon: Target,
    metric: "±1mm Std Dev"
  },
  {
    id: "equipment",
    title: "Modern Equipment",
    subtitle: "Robotic Total Stations",
    description: "Using advanced digitized total stations, laser vertical lines, and high-precision electronic distance meters (EDM).",
    icon: Cpu,
    metric: "100% Calibrated"
  },
  {
    id: "team",
    title: "Experienced Team",
    subtitle: "Expert Field Engineers",
    description: "Expert surveyors who understand complex alignments, structural benchmarks, and Indian real estate standards.",
    icon: Users,
    metric: "Karnataka Experts"
  },
  {
    id: "turnaround",
    title: "Timely Delivery",
    subtitle: "Realtime Site Logistics",
    description: "Daily AutoCAD layouts and level reports generated promptly to maintain on-schedule client operations.",
    icon: Zap,
    metric: "24-Hour Drafts"
  },
  {
    id: "reliability",
    title: "Reliable Results",
    subtitle: "Invariable Coordinate Consistency",
    description: "Our dual-axis compensations and physical countermeasure checks ensure data matches real structures correctly.",
    icon: ShieldCheck,
    metric: "Zero Recalls"
  },
  {
    id: "professionalism",
    title: "Professional Support",
    subtitle: "Calm Site Conduct",
    description: "Full compliance with on-site PPE and safety protocols, delivering smooth coordination with project managers.",
    icon: HardHat,
    metric: "PPE Equipped"
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-32 relative bg-[#111111] overflow-hidden border-t border-white/5">
      {/* Immersive background graphic of high-tech instrumentation calibration */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&q=80&w=2000"
          alt="High Precision Surveying Instrumentation"
          className="w-full h-full object-cover object-center scale-100 opacity-20 filter brightness-[0.3]"
        />
        <div className="absolute inset-0 bg-[#111111]/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-transparent to-[#111111]" />
        <div className="absolute inset-0 fine-grid opacity-15 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Title block formatted in clean luxury styling */}
        <div className="text-center max-w-2xl mx-auto mb-20 flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 mb-4 font-sans font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
            <span className="text-[10px] tracking-widest text-[#E53935] uppercase">
              THE GEOAXIS STANDARD
            </span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Why Leading Developers <br />
            <span className="text-[#E53935]">Contract GeoAxis</span>
          </h2>
          <div className="h-[2.5px] w-12 bg-[#E53935] mt-5" />
        </div>

        {/* Beautiful Dark Glass Bento Grid layout */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit) => {
            const IconComp = benefit.icon;
            return (
              <div
                key={benefit.id}
                className="bg-white/[0.02] p-6 sm:p-8 rounded-2xl border border-white/10 relative flex flex-col justify-between overflow-hidden group hover:border-[#E53935]/40 hover:bg-white/[0.04] hover:shadow-[0_12px_45px_rgba(229,57,53,0.15)] transition-all duration-500"
              >
                {/* Background ambient subtle blur glow on hover */}
                <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-[#E53935]/5 rounded-full blur-2xl transition-all duration-500" />

                {/* Card Top: Identifier Icon & Metric chip */}
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 bg-white/[0.03] text-white rounded-xl flex items-center justify-center group-hover:bg-[#E53935] transition-all duration-550 shrink-0 shadow-md border border-white/5">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="font-sans text-[10px] font-bold text-zinc-400 group-hover:text-white transition-colors border border-white/10 px-3 py-1 rounded-full bg-[#111111]">
                    {benefit.metric}
                  </span>
                </div>

                {/* Card Header text */}
                <div className="mt-8 flex flex-col gap-1">
                  <h3 className="font-sans text-white font-bold text-lg tracking-wide group-hover:text-[#E53935] transition-colors">
                    {benefit.title}
                  </h3>
                  <span className="font-sans text-[9px] text-zinc-500 uppercase tracking-widest block font-extrabold">
                    {benefit.subtitle}
                  </span>
                </div>

                {/* Card description */}
                <p className="text-zinc-400 text-xs sm:text-sm mt-3 leading-relaxed font-normal">
                  {benefit.description}
                </p>

                {/* Lower tiny border marker */}
                <div className="w-4 h-[1px] bg-white/10 mt-6 group-hover:w-full group-hover:bg-[#E53935] transition-all duration-500" />
              </div>
            );
          })}
        </div>

        {/* Bottom micro-banner stating real compliance to state grid marks with elegant glow */}
        <div className="mt-16 border border-white/10 bg-white/[0.02] backdrop-blur-md px-6 py-6 rounded-2xl max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-zinc-400 shadow-xl">
          <div className="flex items-center gap-2.5">
            <Compass className="w-4 h-4 text-[#E53935] shrink-0" />
            <span className="text-left leading-relaxed font-normal">
              Dual check calibration: All total station setups are verified with independent mechanical auto-levels to counter electromagnetic deviations.
            </span>
          </div>
          <a
            href="#contact"
            className="text-white hover:text-[#E53935] font-bold uppercase shrink-0 transition-colors tracking-widest border-b border-white/20 hover:border-[#E53935] pb-0.5"
          >
            Review Specs &rarr;
          </a>
        </div>

      </div>
    </section>
  );
}
