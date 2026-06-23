import React from "react";
import Hero from "../components/Hero";
import { Link } from "../components/Link";
import WhyChooseUs from "../components/WhyChooseUs";
import { Compass, Lightbulb, CheckSquare, ShieldCheck, ArrowRight, HardHat, Phone } from "lucide-react";
import { ProjectType } from "../types";

// Standard 3 featured services for Home preview
const FEATURED_SERVICES = [
  {
    id: "total-station",
    title: "Total Station Survey",
    description: "Sub-millimeter accurate electronic distance & angular measurement sweeps for complete geodetic reference control.",
    icon: Compass,
    href: "/services"
  },
  {
    id: "layout-marking",
    title: "Layout Marking",
    description: "Highly detailed staking of structural columns, pile points, gridlines, and outer boundary lines directly onto your site.",
    icon: CheckSquare,
    href: "/services"
  },
  {
    id: "topographic-survey",
    title: "Topographic Survey",
    description: "High-density digital mapping of terrain elevation contours, natural structures, trees, roads, and utilities.",
    icon: Lightbulb,
    href: "/services"
  }
];

// Standard Curated Projects for Home preview
const HOME_PROJECTS_FALLBACK: ProjectType[] = [
  {
    id: "tungabhadra-river",
    title: "Tungabhadra River Level Survey",
    location: "Ballari District, Karnataka",
    description: "Performed high-precision, horizontal and vertical level surveys along the riverbeds for regional flood elevation checks, spillway contours, and crucial municipal engineering planning.",
    imageUrl: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1200&h=800",
    equipmentUsed: ["High-Precision Digital Auto-Level", "Heavy-Duty Carbon Tripods", "Sokia Prism Systems"]
  },
  {
    id: "ontrack-construction",
    title: "Ontrack Construction Survey Works",
    location: "Harohalli, Kanakapura, Karnataka",
    description: "Executed comprehensive electronic Total Station grid layouts, coordinate marking, and construction alignment surveying for core structural alignments, pile points tracking, and footing setups.",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200&h=800",
    equipmentUsed: ["Leica TS07 manual Total Station", "Dual-Axis Electronic Compensator", "Structural Offset Pins"]
  }
];

interface HomeProps {
  projects?: ProjectType[];
}

export default function Home({ projects = [] }: HomeProps) {
  // Show first 2 prominent projects
  const featuredProjects = projects.length > 0 ? projects.slice(0, 2) : HOME_PROJECTS_FALLBACK;

  return (
    <div className="animate-fade-in relative">
      {/* 1. Hero segment */}
      <Hero />

      {/* 2. Company Introduction card with aesthetic dark-glass container */}
      <section className="py-24 relative bg-[#111111] overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10 w-full">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Compass className="w-4 h-4 text-[#E53935]" />
              <span className="font-sans text-xs text-[#E53935] tracking-widest uppercase font-bold">
                Professional Land Demarcation
              </span>
            </div>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              Sovereign Precision & <br />
              <span className="text-[#E53935]">Indian Civil Standards</span>
            </h2>
            <div className="h-[2px] w-12 bg-[#E53935] mt-5" />
          </div>
          <div className="flex flex-col gap-6 text-zinc-400 font-sans text-sm sm:text-base">
            <p className="text-white font-semibold text-base sm:text-lg">
              Operating with sub-millimeter precision across Karnataka, GeoAxis Surveys utilizes high-grade electronic Total Stations to prevent multi-million rupee construction errors.
            </p>
            <p className="leading-relaxed">
              We stand apart because our engineering crew verifies digitized satellite measurements with physical, double-axis counterbalancing field checks. Whether layout-marking raw terrain, charting elevation contour levels, or plotting exact legal partition stones, we map structural realities with absolute clarity.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-[#E53935] border-b border-white/10 hover:border-[#E53935] pb-1 transition-all duration-300"
              >
                Learn About Our Integrity &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Services Segment */}
      <section className="py-24 relative bg-[#0d0d0d] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
                <span className="font-sans text-[10px] tracking-widest text-[#E53935] uppercase font-bold">
                  Core Engineering Capabilities
                </span>
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl font-black text-white leading-tight">
                Featured Surveying Solutions
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 px-6 py-3 border border-white/10 hover:border-[#E53935]/40 hover:bg-[#E53935]/5 rounded-xl text-xs font-sans tracking-widest text-white hover:text-[#E53935] uppercase font-bold transition-all duration-300"
            >
              Explore All 8 Services
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {FEATURED_SERVICES.map((serv, idx) => {
              const IconComp = serv.icon;
              return (
                <div
                  key={serv.id}
                  className="bg-white/[0.02] border border-white/5 hover:border-[#E53935]/30 p-8 rounded-2xl flex flex-col justify-between hover:bg-white/[0.04] transition-all duration-500 relative overflow-hidden group shadow-lg"
                >
                  <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#E53935]/5 rounded-full blur-2xl group-hover:scale-125 transition-all duration-500" />
                  <div>
                    <div className="w-12 h-12 bg-white/[0.03] text-zinc-350 border border-white/5 group-hover:bg-[#E53935] group-hover:text-white rounded-xl flex items-center justify-center transition-all duration-500 mb-6">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="font-sans text-white text-lg font-bold mb-3 group-hover:text-[#E53935] transition-colors">
                      {serv.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                      {serv.description}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-white/5">
                    <Link
                      href={serv.href}
                      className="text-[11px] font-sans font-bold uppercase tracking-widest text-[#E53935] hover:text-white transition-colors duration-200 inline-flex items-center gap-1.5"
                    >
                      Process & Image &rarr;
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Projects Segment */}
      <section className="py-24 relative bg-[#111111] overflow-hidden border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
                <span className="font-sans text-[10px] tracking-widest text-[#E53935] uppercase font-bold">
                  On-Site Realizations
                </span>
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl font-black text-white leading-tight">
                Featured Landmark Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 px-6 py-3 border border-white/10 hover:border-[#E53935]/40 hover:bg-[#E53935]/5 rounded-xl text-xs font-sans tracking-widest text-white hover:text-[#E53935] uppercase font-bold transition-all duration-300"
            >
              View Full Projects Archive
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((proj) => (
              <div
                key={proj.id}
                className="bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-500 flex flex-col h-full relative"
              >
                {/* Image panel with dark vignette and gradient overlay */}
                <div className="h-64 overflow-hidden relative border-b border-white/5">
                  <img
                    src={proj.imageUrl}
                    alt={proj.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-[0.75]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                  
                  {/* Location badge on visual overlay */}
                  <div className="absolute bottom-4 left-4 bg-[#111111]/85 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-sans font-bold text-[#E53935]">
                    {proj.location}
                  </div>
                </div>

                {/* Info board panel */}
                <div className="p-6 sm:p-8 flex flex-col justify-between grow">
                  <div>
                    <h3 className="font-sans text-white text-xl font-bold tracking-tight mb-3 group-hover:text-[#E53935] transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-zinc-400 font-sans text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                      {proj.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2 items-center">
                    <span className="font-sans text-[10px] font-bold text-zinc-500 uppercase tracking-widest shrink-0">
                      Standard Gear:
                    </span>
                    {proj.equipmentUsed.slice(0, 1).map((eq, i) => (
                      <span
                        key={i}
                        className="font-sans text-[9px] font-semibold text-zinc-300 border border-white/5 px-2.5 py-1 rounded-md bg-[#111111]"
                      >
                        {eq}
                      </span>
                    ))}
                    <div className="ml-auto">
                      <Link
                        href="/projects"
                        className="text-[10px] font-sans font-bold text-[#E53935] hover:text-white uppercase tracking-wider"
                      >
                        Explore Project &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us Segment */}
      <WhyChooseUs />

      {/* 6. Call To Action Panel */}
      <section className="py-24 relative bg-[#0e0e0e] overflow-hidden border-t border-white/5">
        <div className="absolute inset-x-0 top-0 h-[100px] bg-gradient-to-b from-[#111111] to-transparent pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#E53935]/[0.03] rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 w-full flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
            <HardHat className="w-4 h-4 text-[#E53935] shrink-0" />
            <span className="font-sans text-[10px] tracking-widest text-zinc-300 uppercase font-black">
              Zero tolerance layout marking
            </span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-6">
            Ready to Lock In Precise Field Coordinate Control?
          </h2>
          <p className="font-sans text-xs sm:text-base text-zinc-400 max-w-2xl leading-relaxed mb-10">
            Secure the accuracy of your layouts, column points, boundary structures, and digital terrain curves. Enter your site parameters to receive an instant, zero-obligation technical quota.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-xl bg-[#E53935] hover:bg-[#c62828] text-white font-sans text-xs uppercase tracking-widest font-bold shadow-xl shadow-[#E53935]/20 cursor-pointer text-center"
            >
              Request Free Consultation
            </Link>
            <a
              href="tel:+918105025743"
              className="px-8 py-3.5 rounded-xl border border-white/10 hover:border-[#E53935]/40 hover:bg-[#E53935]/5 text-white font-sans text-xs uppercase tracking-widest font-bold transition-all duration-300 inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-3.5 text-[#E53935]" />
              Call Hotline Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
