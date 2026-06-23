import { Target, Compass, Sparkles, HardHat, FileLineChart } from "lucide-react";

export default function About() {
  const pillars = [
    {
      icon: Target,
      title: "Sub-Millimeter Integrity",
      description: "Our core pledge. Every coordinate marking, elevation level benchmark, and boundary node matches strict safety tolerances without variance, preventing structural disputes or misalignment."
    },
    {
      icon: HardHat,
      title: "Enterprise Site Delivery",
      description: "Committed to adhering to on-site Indian structural standards. We cooperate with project coordinators in Bengaluru and throughout Karnataka, prioritizing zero delays."
    },
    {
      icon: FileLineChart,
      title: "Raw AutoCAD Output",
      description: "We deliver clear technical AutoCAD dwg files, calculated levels sheets, and visual topography contour maps with structured point labels for instant architectural ingestion."
    }
  ];

  return (
    <section id="about" className="py-32 relative bg-[#111111] overflow-hidden border-t border-white/5">
      {/* Immersive background graphic of construction site engineers checking layouts */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=2000"
          alt="Engineering site surveying"
          className="w-full h-full object-cover object-center scale-100 opacity-20 filter brightness-[0.35]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-[#111111]/85 to-[#111111]" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Header indicator */}
        <div className="text-left mb-20 max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <Compass className="w-4 h-4 text-[#E53935]" />
            <span className="font-sans text-xs text-[#E53935] tracking-widest uppercase font-bold">
              Engineering Calibration Standards
            </span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
            Engineering Precision For <br />
            <span className="text-[#E53935]">Sovereign Land Integrity</span>
          </h2>
          <div className="h-[2px] w-16 bg-[#E53935] mt-5" />
        </div>

        {/* Brand overview content and statistics */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-7 flex flex-col gap-6 text-zinc-300">
            <p className="text-base sm:text-lg leading-relaxed text-white font-semibold">
              GeoAxis Surveys is a professional, high-accuracy engineering and land surveying firm operating across Karnataka. We specialize in mapping structural realities with scientific exactness.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
              Implementing modern high-precision robotic Total Stations, auto-levels, and robust computational frameworks, we ensure your site alignments, contour profiles, boundary marking, and topography metrics are secured under certified standards. We have earned immediate trust because our team double-checks electronic data registers with manual physical checks to safeguard structural assets from foundation to completion.
            </p>
            
            {/* Elegant statistics board with rounded corners and glass glow */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-6">
              <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl">
                <div className="text-3xl font-bold text-white">100%</div>
                <div className="text-[10px] font-sans font-bold text-zinc-400 mt-1 uppercase tracking-wider">Standard Accuracy</div>
              </div>
              <div className="bg-white/[0.02] border border-white/10 p-5 rounded-2xl">
                <div className="text-3xl font-bold text-[#E53935]">Leica / Sokia</div>
                <div className="text-[10px] font-sans font-bold text-zinc-400 mt-1 uppercase tracking-wider">Top Gear Calibrations</div>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl col-span-2 md:col-span-1">
                <div className="text-3xl font-bold text-white">AutoCAD</div>
                <div className="text-[10px] font-sans font-bold text-zinc-400 mt-1 uppercase tracking-wider">Drafting Compliance</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Luxury glow card */}
            <div className="bg-white/[0.03] backdrop-blur-md p-8 rounded-2xl border border-white/10 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#E53935]/10 rounded-full blur-xl" />
              <div className="flex items-center gap-2 mb-4 font-sans text-xs font-bold text-[#E53935] tracking-wider uppercase">
                <Sparkles className="w-4 h-4 shrink-0" />
                OUR QUALITY VALUE PROPOSITION
              </div>
              <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                We believe in zero-tolerance measuring. All instrumentation underwent certified testing prior to mobilization on site. We take satisfaction in ensuring residential layouts, high-rise buildings, resort terrains, and major riverbeds are documented error-free.
              </p>
              <div className="font-sans text-[11px] text-zinc-450 bg-black/40 p-4 rounded-xl border border-white/5 flex flex-col gap-2 shadow-inner">
                <div className="text-[#E53935] font-semibold">• Indian engineering standards applied.</div>
                <div className="text-zinc-300">• Fast turnarounds on AutoCAD deliverables.</div>
              </div>
            </div>
          </div>

        </div>

        {/* Brand pillars layout using the same pristine dark-glass layout */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">
          {pillars.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="bg-[#1E293B]/20 backdrop-blur-sm p-6 rounded-2xl border border-slate-800/80 flex flex-col gap-4 hover:border-[#E53935]/40 hover:bg-[#1E293B]/45 hover:shadow-[0_8px_30px_rgba(229,57,53,0.1)] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E53935]/10 flex items-center justify-center text-[#E53935] shadow-sm shrink-0 border border-[#E53935]/20">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="font-sans font-bold text-lg text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
