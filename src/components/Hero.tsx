import { ArrowRight, Compass, ShieldCheck, Zap } from "lucide-react";
import { Link } from "./Link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Immersive cinematic field surveying background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000"
          alt="Premium Construction Surveying Leica Total Station Site"
          className="w-full h-full object-cover object-center scale-100 filter brightness-[0.35] saturate-[1.05]"
        />
        {/* Soft elegant linear and radial gradient dark overlay to maximize text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/85 to-black/50" />
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Engineering grids */}
        <div className="absolute inset-0 fine-grid opacity-15 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full pt-32 pb-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copywriting Segment */}
          <div className="lg:col-span-8 flex flex-col items-start gap-6 text-left">
            {/* Elegant luxury pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-[#E53935] animate-pulse" />
              <span className="font-sans text-[10px] font-bold tracking-widest text-[#E53935] uppercase">
                ISO ALIGNED • MILLIMETER-LEVEL ACCURACY
              </span>
            </div>

            {/* Welcoming Introduction Badge/Text Group */}
            <div className="flex flex-col gap-1.5 items-start mt-2 animate-fade-in">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-black/60 border-l-2 border-[#E53935] backdrop-blur-md text-white shadow-xl">
                <span className="text-xs sm:text-sm font-sans tracking-widest font-extrabold uppercase">
                  Welcome to <span className="text-[#E53935]">GeoAxis Surveys</span>
                </span>
              </div>
              <span className="text-[10px] sm:text-xs font-mono tracking-widest text-zinc-400 pl-1 uppercase">
                "Precision in Every Point."
              </span>
            </div>

            {/* Main title */}
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.15] tracking-tight">
              Precision Surveying for <br />
              <span className="text-[#E53935]">Infrastructure, Construction</span> <br />
              & Land Development
            </h1>

            {/* Subheading */}
            <p className="font-sans text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed font-normal">
              GeoAxis Surveys delivers high-accuracy Total Station, Topographic, Boundary, As-Built, and Level Surveys using modern equipment and experienced field engineers.
            </p>

            {/* Premium, crisp, high-contrast engineering metrics panel */}
            <div className="flex flex-col gap-3 pt-6 pb-2 border-t border-white/10 w-full max-w-xl text-xs font-sans text-zinc-400">
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span className="font-semibold text-zinc-300">EQUIPMENT TYPE:</span>
                  <span>Leica Total Station (Dual-Axis)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#E53935]" />
                  <span className="font-semibold text-zinc-300">TOLERANCE:</span>
                  <span>Sub-Millimeter</span>
                </div>
              </div>
              <div className="flex items-start gap-2 pt-1.5 border-t border-white/[0.05]">
                <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-zinc-300">REGIONS:</span>
                  <span className="ml-1.5 text-zinc-300">Serving Karnataka &amp; South States</span>
                </div>
              </div>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-4 relative z-20 pointer-events-auto">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  window.history.pushState({}, "", "/contact");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-full sm:w-auto px-8 py-4 text-xs font-sans tracking-widest text-white bg-[#E53935] hover:bg-[#c62828] hover:shadow-2xl hover:shadow-[#E53935]/30 transition-all rounded font-bold text-center uppercase flex items-center justify-center gap-2 group cursor-pointer"
              >
                Request a Survey
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  window.history.pushState({}, "", "/projects");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-full sm:w-auto px-8 py-4 text-xs font-sans tracking-widest text-white bg-white/5 border border-white/15 hover:bg-white/10 hover:border-white/20 transition-all rounded font-bold text-center uppercase shadow-sm cursor-pointer"
              >
                View Projects
              </a>
            </div>

            {/* Compact premium stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full pt-8 mt-4 border-t border-white/10">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">500+</p>
                <p className="text-[9px] uppercase tracking-wider text-[#E53935] font-bold mt-1">Survey Locations</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-white">1000+</p>
                <p className="text-[9px] uppercase tracking-wider text-[#E53935] font-bold mt-1">Acres Mapped</p>
              </div>
              <div>
                <p className="text-sm font-black text-white leading-tight">Construction &</p>
                <p className="text-[9px] uppercase tracking-wider text-zinc-400 font-bold mt-1">Infrastructure Experts</p>
              </div>
              <div>
                <p className="text-sm font-black text-white leading-tight">Fast</p>
                <p className="text-[9px] uppercase tracking-wider text-zinc-400 font-bold mt-1">Turnaround</p>
              </div>
            </div>
            
          </div>

          {/* Premium Architectural floating features glass highlight card */}
          <div className="lg:col-span-4 relative hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-xs dark-glass-card rounded-2xl p-6 flex flex-col gap-5 border border-white/10 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-sans text-[10px] font-bold text-zinc-400 tracking-wider uppercase">
                    GEOAXIS ACTIVE CONTROL
                  </span>
                </div>
                <span className="text-[10px] font-bold text-[#E53935] uppercase">
                  CALIBRATED
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <div className="p-3 bg-white/[0.03] rounded-xl border border-white/5 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#E53935]/15 flex items-center justify-center text-[#E53935] shrink-0">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Advanced Geodesy</h4>
                    <p className="text-[11px] text-zinc-400 mt-0.5">Leica Total Stations with automated level confirmations.</p>
                  </div>
                </div>

                <div className="p-3 bg-white/[0.03] rounded-xl border border-white/5 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center text-emerald-500 shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Zero Target Errors</h4>
                    <p className="text-[11px] text-zinc-400 mt-0.5">Double check workflows ensuring absolute boundary validation.</p>
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-center text-zinc-400 font-sans border-t border-white/5 pt-3">
                Precision standard verified for premier property development layouts in South India.
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
