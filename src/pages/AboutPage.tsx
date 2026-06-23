import React from "react";
import { Compass, Target, ShieldCheck, Cpu, HardHat, Award, Eye, FileLineChart } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      title: "Scientific Exactness",
      description: "Our surveys don't rely on generic approximations. We conduct precise geodetic calculations, establishing closed-loop control traverses supporting on-site benchmarks with millimeter accuracy limits.",
      icon: Target
    },
    {
      title: "Regulatory Compliance",
      description: "Full compliance with standard Karnataka land division statutes, state revenue layout standards, and direct architectural CAD requirements for unified development submissions.",
      icon: ShieldCheck
    },
    {
      title: "Real-time Site Synergy",
      description: "We fit smoothly into active construction teams, delivering fast stakeout cycles, laser alignments checks, and elevation logs on active concrete structures.",
      icon: HardHat
    }
  ];

  const technologies = [
    {
      name: "Robotic & Manual Total Stations",
      brand: "Leica FlexLine Series & Sokia TS",
      desc: "Dual-axis liquid compensators offering sub-second angular sensitivity and high-frequency EDM for precise coordinate sweeps.",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "High-Precision Leveling Rigs",
      brand: "Digital Dumpies & Auto-Levels",
      desc: "Precision optical magnification standards connected to nearby Survey Department mean sea level benchmarks for perfect drainage and sewage alignments.",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
    },
    {
      name: "Vector Layout Ingestion Boards",
      brand: "AutoCAD Civil 3D & MicroStation",
      desc: "Fast digital conversion of architects' design DWG files into coordinate arrays for seamless Total Station uploading and millimeter peg markings.",
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="py-24 sm:py-32 relative bg-[#111111] overflow-hidden min-h-screen text-zinc-300">
      
      {/* Background visual asset overlay */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#E53935]/15 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-zinc-800/20 rounded-full blur-[150px]" />
        <div className="absolute inset-0 fine-grid opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Editorial Heading Panel */}
        <div className="text-left mb-16 max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <Compass className="w-4 h-4 text-[#E53935]" />
            <span className="font-sans text-xs text-[#E53935] tracking-widest uppercase font-bold">
              Company Overview & Sovereignty
            </span>
          </div>
          <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
            Engineering Standards <br />
            <span className="text-[#E53935]">Applied At Sub-Millimeter Levels</span>
          </h1>
          <p className="font-sans text-sm sm:text-lg text-zinc-400 mt-6 leading-relaxed max-w-2xl">
            Established with a deep commitment to mapping physical structures and boundary networks exactly, GeoAxis Surveys acts as a precision engineering advisor to civil groups, landowners, and developers throughout Karnataka.
          </p>
          <div className="h-[2px] w-24 bg-[#E53935] mt-8" />
        </div>

        {/* 1. Deep Core Narrative */}
        <div className="grid lg:grid-cols-12 gap-12 mt-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6 text-sm sm:text-base leading-relaxed text-zinc-400">
            <p className="text-white font-medium text-lg leading-relaxed">
              Why accuracy matters: In high-value sectors, a minor margin of coordinate layout skew can delay concrete schedules, misplace columns, or cause boundary property overlaps.
            </p>
            <p>
              At GeoAxis, we remove guesswork by establishing absolute reference networks. Our process begins with thorough record checking of layout boundaries, and connects securely with state geodetic benchmarks. Every field session integrates double-check controls to bypass magnetic interference, equipment settling margins, or coordinate reading skewing.
            </p>
            <p>
              By translating complex architectural plans into physical layout pegs, and supplying AutoCAD drawings, we ensure projects proceed without structural deviation. Our team delivers direct compliance checks throughout foundation, earthwork, structure, and final built completion across South India.
            </p>

            {/* Quick Metrics display */}
            <div className="grid grid-cols-3 gap-4 pt-4 mt-4">
              <div className="border border-white/5 bg-white/[0.01] p-4 rounded-xl text-center">
                <span className="block text-2xl font-bold text-white">±1mm</span>
                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider block mt-1">
                  Point Consistency Limit
                </span>
              </div>
              <div className="border border-white/5 bg-white/[0.01] p-4 rounded-xl text-center">
                <span className="block text-2xl font-bold text-[#E53935]">1.5K+</span>
                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider block mt-1">
                  Layouts Marked
                </span>
              </div>
              <div className="border border-white/5 bg-white/[0.01] p-4 rounded-xl text-center">
                <span className="block text-2xl font-bold text-white">0%</span>
                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider block mt-1">
                  Boundary Exclusions
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/[0.02] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden flex flex-col gap-6">
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-[#E53935]/5 rounded-full blur-[60px]" />
            <h3 className="text-white font-sans text-lg font-bold tracking-tight border-b border-white/5 pb-3">
              Commitment to On-Site Engineering Standards
            </h3>
            <ul className="flex flex-col gap-4 text-xs sm:text-sm text-zinc-400">
              <li className="flex gap-2.5">
                <Award className="w-5 h-5 text-[#E53935] shrink-0" />
                <span>Dual check control circles verified before any stake marking.</span>
              </li>
              <li className="flex gap-2.5">
                <Cpu className="w-5 h-5 text-[#E53935] shrink-0" />
                <span>Leica and Sokia digital distance measuring modules kept fully certified.</span>
              </li>
              <li className="flex gap-2.5">
                <HardHat className="w-5 h-5 text-[#E53935] shrink-0" />
                <span>Our survey crews are fully PPE-compliant on-site, adhering to corporate rules.</span>
              </li>
              <li className="flex gap-2.5">
                <FileLineChart className="w-5 h-5 text-[#E53935] shrink-0" />
                <span>Transparent DWG layers aligned perfectly to your drawing units.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 2. Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 my-24">
          <div className="bg-white/[0.01] border border-white/5 hover:border-[#E53935]/20 p-8 rounded-2xl flex flex-col gap-4 shadow-xl transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-[#E53935]/10 flex items-center justify-center border border-[#E53935]/20">
              <Compass className="w-5 h-5 text-[#E53935]" />
            </div>
            <h3 className="font-sans text-xl font-bold text-white">Our Mission</h3>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-normal">
              To supply sub-millimeter accurate surveying layouts and geodetic reference models that completely protect physical properties from disputes. We aim to support development groups, preventing layout errors on every building site we service.
            </p>
          </div>
          <div className="bg-white/[0.01] border border-white/5 hover:border-[#E53935]/20 p-8 rounded-2xl flex flex-col gap-4 shadow-xl transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-[#E53935]/10 flex items-center justify-center border border-[#E53935]/20">
              <Eye className="w-5 h-5 text-[#E53935]" />
            </div>
            <h3 className="font-sans text-xl font-bold text-white">Our Vision</h3>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-normal">
              To remain South India's premier choice for challenging land and construction surveys. By combining advanced digital tools, robust verification procedures, and rapid CAD asset delivery, we establish a reliable standard for developers.
            </p>
          </div>
        </div>

        {/* 3. Surveying Expertise */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-sans text-xs text-[#E53935] tracking-widest uppercase font-extrabold block mb-3">
              Proven Technical Fields
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Survey Disciplines We Corely Manage
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Geodetic Traversing",
                desc: "Fixing core benchmarks across vast horizons using coordinate reference techniques and GPS baseline alignment loops."
              },
              {
                title: "Vertical Alignment",
                desc: "Calculating building height verticality (plumbness check), maintaining elevator shaft lines, and column placements."
              },
              {
                title: "Volumetric Excavations",
                desc: "Mapping earth level profiles before and after operations, calculating earthwork volume cut-and-fill metrics perfectly."
              },
              {
                title: "Cadastral Realignment",
                desc: "Securing complicated property perimeters, reviewing old partition stone plans, and legal property boundary demarcation."
              }
            ].map((exp, idx) => (
              <div key={idx} className="bg-white/[0.02] border border-white/5 p-6 rounded-xl hover:bg-white/[0.04] transition-all">
                <span className="text-xs font-bold text-[#E53935] block mb-2 font-mono">0{idx + 1}.</span>
                <h4 className="text-white font-bold text-base mb-2">{exp.title}</h4>
                <p className="text-zinc-500 text-xs leading-relaxed">{exp.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Equipment & Technology Showcase */}
        <div>
          <div className="mb-16">
            <span className="font-sans text-xs text-[#E53935] tracking-widest uppercase font-extrabold block mb-3">
              Precision Instruments
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              High-Precision Hardware & System Tech
            </h2>
            <div className="h-[2px] w-12 bg-[#E53935] mt-5" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {technologies.map((tech, idx) => (
              <div
                key={idx}
                className="bg-white/[0.01] border border-white/5 rounded-2xl overflow-hidden group flex flex-col h-full hover:border-[#E53935]/25 hover:shadow-xl transition-all duration-300"
              >
                <div className="h-48 overflow-hidden relative border-b border-white/5">
                  <img
                    src={tech.image}
                    alt={tech.name}
                    className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500 brightness-75"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent" />
                </div>
                <div className="p-6 flex flex-col justify-between grow">
                  <div>
                    <span className="text-[10px] font-bold text-[#E53935] uppercase tracking-widest font-sans block mb-1">
                      {tech.brand}
                    </span>
                    <h3 className="text-white text-base sm:text-lg font-bold mb-3 font-sans group-hover:text-[#E53935] transition-colors">
                      {tech.name}
                    </h3>
                    <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-normal">
                      {tech.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
