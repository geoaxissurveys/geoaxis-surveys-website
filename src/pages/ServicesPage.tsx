import React, { useState } from "react";
import { Compass, Grid, Ruler, Map, Layers, Activity, CheckSquare, HardHat, PenTool, X, ShieldCheck, FileText } from "lucide-react";

interface ServiceType {
  id: string;
  title: string;
  description: string;
  icon: any;
  imageUrl: string;
  extendedDetails: string[];
  siteProcess: string[];
}

const SERVICES_DATA: ServiceType[] = [
  {
    id: "total-station",
    title: "Total Station Survey",
    description: "We use digital electronic Total Stations operated by a professional surveyor on a tripod to capture the exact coordinates of your site bounds and corners, giving your architect error-free data.",
    icon: Compass,
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000",
    extendedDetails: [
      "Total Station electronic distance mapping (EDM)",
      "Boundary line coordinate capture",
      "Establishment of permanent local survey benchmarks",
      "Exact site perimeter coordinate sweeping"
    ],
    siteProcess: [
      "Phase 1: Professional Instrument Setup – Our surveyor places the electronic Total Station on a stable tripod over a reference mark on your land.",
      "Phase 2: Referencing the Grounds – We align our laser sights to known stable pillars, walls, or reference benchmarks to configure orientation.",
      "Phase 3: Coordinate Point Mapping – We laser-measure all your compound boundaries, structures, and land corner points.",
      "Phase 4: AutoCAD Blueprints Generation – We convert the laser points into a perfect DWG/PDF file that matches the on-field truth exactly for your designers."
    ]
  },
  {
    id: "layout-marking",
    title: "Layout Marking",
    description: "Instead of confusing paper charts, we mark the exact excavation trenches with bright white powder on the ground, and drive 4 solid reference pegs for each column. Your carpenters can easily stretch a thread between these 4 points to build a straight house pillar without any skews.",
    icon: Grid,
    imageUrl: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=1000",
    extendedDetails: [
      "4-Corner offset references for columns & footings",
      "Excavation boundary and white powder trench-lining",
      "Column centerlines and masonry wall offsets",
      "Precise grade staking and foundation alignments"
    ],
    siteProcess: [
      "Phase 1: Blueprint Loading – We import your official building centerline plan and column layouts straight into our digital surveying software.",
      "Phase 2: White Powder Demarcation – We mark the footing and trench borders directly on the ground using bright white lime powder so excavators can dig easily.",
      "Phase 3: 4-Corner Column Offsets – For every pillar, we drive 4 precise steel nails or pegs over the concrete footing to locate the column corners with zero room for error.",
      "Phase 4: Simple Builder Handover – Shuttering carpenters can stretch simple grid cords between these 4 pins to align formwork boards and pour straight pillars immediately."
    ]
  },
  {
    id: "boundary-survey",
    title: "Boundary Survey",
    description: "We mark exact property borders with durable concrete boundary stones to protect your land. We cross-verify everything with official government maps so you are fully protected from neighbor disputes and encroachments.",
    icon: Ruler,
    imageUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1000",
    extendedDetails: [
      "Perimeter measurements synced with revenue maps",
      "Verification of adjacent neighbor wall encroachments",
      "Establishment of permanent boundary coordinates",
      "Dispute-free legal boundary validation blueprints"
    ],
    siteProcess: [
      "Phase 1: Document Study – We verify village maps, state land records, and your title deeds to find historical reference boundaries.",
      "Phase 2: Perimeter Measurements – We measure the exact boundary length and angles across neighboring fences and partition lines.",
      "Phase 3: Encroachment Check – We pinpoint and document any overstepping neighbor structures, walls, or unauthorized fence alignments.",
      "Phase 4: Permanent Marker Cementing – We plant durable concrete or granite milestone pillars painted red at every true corner with zero margin of error."
    ]
  },
  {
    id: "topographic-survey",
    title: "Topographic Survey",
    description: "We map all natural and artificial elements at your site — including trees, utility pipelines, cables, paths, and level variations — so that you know exactly what is on your land before building.",
    icon: Map,
    imageUrl: "https://images.unsplash.com/photo-1473163928189-364b2c4e1135?auto=format&fit=crop&q=80&w=1000",
    extendedDetails: [
      "Mapping trees, boulders, roads, and slopes",
      "Location of visible chambers and utility lines",
      "Detailed height measurements across all assets",
      "High-precision 3D Digital Terrain Model (DTM)"
    ],
    siteProcess: [
      "Phase 1: Base Reference Calibration – We connect our digital sensors to absolute local benchmark reference coordinates.",
      "Phase 2: Mapping Trees & Features – We laser-scan every tree trunk diameter, water-main, existing wall, utility post, and rock boulder.",
      "Phase 3: Height Measurements – We track height and slope patterns across all open zones to map levels.",
      "Phase 4: Interactive 2D/3D Plan – We supply multi-layer drawings showing every single item exactly where it sits on your land."
    ]
  },
  {
    id: "contour-survey",
    title: "Contour Survey",
    description: "We measure natural slope curves to calculate exactly how much soil you need to excavate or pour. This avoids cheating by local soil contractors and saves you substantial money during site leveling.",
    icon: Layers,
    imageUrl: "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&q=80&w=1000",
    extendedDetails: [
      "Contour interval slope charts (0.5m or 1m grid)",
      "3D volumetric earthwork estimations (Cut & Fill)",
      "Rainwater natural drainage flows and grade design",
      "Roadway and landscape slope elevation planning"
    ],
    siteProcess: [
      "Phase 1: Grid Height Surveying – We map a dense grid points layout matching your terrain’s dips and ridges.",
      "Phase 2: Recording Earth Slopes – We trace how the land slopes, showing where rainwater will naturally drain.",
      "Phase 3: Digital Contour Charting – We generate elevation curve rings on your map showing steep and flat zones.",
      "Phase 4: Cutting & Filling Report – We provide precise volume sheets showing how much dirt must be leveled, giving you control over contractor rates."
    ]
  },
  {
    id: "level-survey",
    title: "Level Survey",
    description: "We verify elevation marks from stable points to ensure house roofs, basements, and sewer pipes slot into flat levels, protecting your house from water stagnation and faulty flows.",
    icon: Activity,
    imageUrl: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=1000",
    extendedDetails: [
      "Reduced Level (RL) transfer from stable benchmarks",
      "Differential leveling runs using digital levels",
      "Damp-proof course (DPC) and slab leveling markers",
      "Plumbing pipe gradient level alignment guides"
    ],
    siteProcess: [
      "Phase 1: Standard Height Import – We transfer verified standard elevations from nearest stable state benchmarks directly to your plot.",
      "Phase 2: Temporary Benchmark Setting – We paint permanent, bright red benchmark lines on indestructible columns or pillars on-site.",
      "Phase 3: Floor & Pipe Aligning – We provide precise height marks for foundations, damp courses, and plumbing pipe slopes.",
      "Phase 4: Level Hand-over – We give your mason teams exact levels to ensure basement slabs are flat and water flows easily into drains."
    ]
  },
  {
    id: "as-built-survey",
    title: "As-Built Survey",
    description: "Once your concrete pillars and walls are cast, we audit them against the architect's designs. This highlights any construction mistakes in columns/walls and provides layout documents for smooth municipal clearance.",
    icon: CheckSquare,
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000",
    extendedDetails: [
      "Finished columns and walls coordinate scans",
      "Deviation and plumbness (tilt) verification reports",
      "Finished floor level height comparison checks",
      "Plan preparation for municipal occupancy cards"
    ],
    siteProcess: [
      "Phase 1: Concrete Elements Scan – We measure completed columns, walls, floor heights, and window openings.",
      "Phase 2: CAD Overlay Verification – We overlay our on-site measurements over your architect's conceptual designs.",
      "Phase 3: Deviation Profiling – We create reports highlighting any misplaced pillars or vertical tilting offsets.",
      "Phase 4: Approval Blueprint – We deliver standard structural plan updates required for municipal occupancy certificates."
    ]
  },
  {
    id: "construction-support",
    title: "Construction Support",
    description: "Our surveyor remains on-site periodically to cross-verify carpenter boards, slab grades, and check if column verticality (plumb) is 100% straight before concrete is poured, guaranteeing stable structures.",
    icon: HardHat,
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1000",
    extendedDetails: [
      "Continuous columns verticality checks (plumbline)",
      "Slab formwork levels prior to concrete pouring",
      "Real-time grid offsets for pile machine alignments",
      "Excavation and trench depth guidance checks"
    ],
    siteProcess: [
      "Phase 1: Crew Alignment – We coordinate daily with your civil managers, masonry teams, and carpenter crews on active building schedules.",
      "Phase 2: Shuttering Boards Check – We scan the wood formworks before you pour concrete to prevent pillars from bulging.",
      "Phase 3: Real-Time Laser Guidance – We project bright laser lines to guide active excavations and brick-laying works.",
      "Phase 4: Plumb Alignment Log – We record column verticality measurements to guarantee the building frame goes straight up."
    ]
  }
];

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);

  const renderIcon = (IconComp: any, classStr: string) => {
    return <IconComp className={classStr} />;
  };

  return (
    <div className="py-24 sm:py-32 bg-[#111111] text-zinc-300 min-h-screen relative overflow-hidden">
      
      {/* Background radial effects */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-24 right-10 w-[500px] h-[500px] bg-[#E53935]/[0.03] rounded-full blur-[150px]" />
        <div className="absolute bottom-24 left-10 w-[500px] h-[500px] bg-zinc-800/[0.05] rounded-full blur-[180px]" />
        <div className="absolute inset-0 fine-grid opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Page Editorial Header */}
        <div className="text-left mb-16 max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <Compass className="w-4 h-4 text-[#E53935]" />
            <span className="font-sans text-xs text-[#E53935] tracking-widest uppercase font-bold">
              Engineering Domain Capabilities
            </span>
          </div>
          <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
            Professional <br />
            <span className="text-[#E53935]">Surveying Services</span>
          </h1>
          <p className="font-sans text-sm sm:text-lg text-zinc-400 mt-6 leading-relaxed max-w-2xl">
            Accurate coordinate solutions powered by state-of-the-art dual-axis electronic Total Stations, automatic levels, and precise AutoCAD processing frameworks. Tap on any service to examine field photographs and step-by-step site execution workflows.
          </p>
          <div className="h-[2px] w-24 bg-[#E53935] mt-8" />
        </div>

        {/* Services Master Bento-Style Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES_DATA.map((service) => {
            return (
              <div
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="bg-white/[0.02] border border-white/5 hover:border-[#E53935]/35 p-6 rounded-2xl flex flex-col justify-between hover:bg-white/[0.04] hover:shadow-[0_12px_45px_rgba(229,57,53,0.12)] transition-all duration-500 cursor-pointer relative overflow-hidden group shadow-lg"
              >
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#E53935]/5 rounded-full blur-2xl group-hover:scale-125 transition-all duration-500" />
                
                <div>
                  {/* Icon Panel */}
                  <div className="w-12 h-12 bg-white/[0.03] text-zinc-350 border border-white/5 group-hover:bg-[#E53935] group-hover:text-white rounded-xl flex items-center justify-center transition-all duration-505 mb-6">
                    {renderIcon(service.icon, "w-5 h-5")}
                  </div>

                  <h3 className="font-sans text-white text-lg font-bold mb-3 group-hover:text-[#E53935] transition-colors leading-tight">
                    {service.title}
                  </h3>
                  
                  <p className="text-zinc-400 font-sans text-xs sm:text-sm leading-relaxed font-normal line-clamp-3">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[11px] font-sans font-extrabold uppercase tracking-widest text-[#E53935] group-hover:translate-x-1.5 transition-transform duration-300 inline-flex items-center gap-1.5">
                    Process & Images &rarr;
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#E53935]/40 group-hover:bg-[#E53935] transition-colors" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Slider Drawer Panel overlay on select */}
        {selectedService && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-end bg-black/85 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setSelectedService(null)}
          >
            {/* Sliding detailed drawer */}
            <div
              className="relative w-full max-w-2xl h-full bg-[#111111] border-l border-white/10 text-white flex flex-col justify-between overflow-y-auto shadow-2xl p-6 sm:p-10 animate-in slide-in-from-right duration-400"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Drawer closer & Title row */}
              <div className="flex items-center justify-between border-b border-white/5 pb-5 mb-8">
                <div className="flex items-center gap-3">
                  <div className="bg-[#E53935]/10 border border-[#E53935]/25 text-[#E53935] p-2.5 rounded-xl">
                    {renderIcon(selectedService.icon, "w-5 h-5")}
                  </div>
                  <h2 className="font-sans text-lg sm:text-2xl font-black tracking-tight text-white uppercase">
                    {selectedService.title}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="p-2.5 rounded-full hover:bg-white/5 text-zinc-400 hover:text-white transition-colors border border-white/5 shadow-inner"
                  aria-label="Close detailed view"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Slider Core Info */}
              <div className="flex flex-col gap-8 grow mb-8">
                
                {/* Field Image display */}
                <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden border border-white/5 shadow-inner">
                  <img
                    src={selectedService.imageUrl}
                    alt={`${selectedService.title} On-site execution view`}
                    className="w-full h-full object-cover object-center filter brightness-90 saturate-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/75 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full text-[9px] font-sans font-bold text-[#E53935] uppercase tracking-wider shadow">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Verified On-Field Standard View
                  </div>
                </div>

                {/* Conceptual description block */}
                <div>
                  <h4 className="font-sans text-[11px] font-bold text-[#E53935] uppercase tracking-widest mb-3">
                    Engineering Strategy Description
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                    {selectedService.description}
                  </p>
                </div>

                {/* Site Workflow process segment */}
                <div className="flex flex-col gap-4">
                  <span className="font-sans text-[11px] font-bold text-white tracking-widest uppercase">
                    On-Site Execution Workflow Phases
                  </span>
                  <div className="flex flex-col gap-5 relative pl-4 border-l border-white/5">
                    {selectedService.siteProcess.map((stepStr, idx) => {
                      const splitIndex = stepStr.indexOf(" – ");
                      const title = splitIndex !== -1 ? stepStr.substring(0, splitIndex) : `Phase ${idx + 1}`;
                      const detail = splitIndex !== -1 ? stepStr.substring(splitIndex + 3) : stepStr;
                      
                      return (
                        <div key={idx} className="relative flex flex-col gap-1.5 text-xs">
                          <div className="absolute -left-[22px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#E53935] border border-black shadow" />
                          <div className="font-sans font-extrabold text-white uppercase tracking-wider text-[10px] flex items-center gap-2">
                            <span className="text-[#E53935] bg-[#E53935]/15 border border-[#E53935]/20 px-1.5 py-0.5 rounded text-[9px]">
                              0{idx + 1}
                            </span>
                            {title}
                          </div>
                          <p className="font-sans text-xs text-zinc-400 leading-relaxed font-normal">
                            {detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Digital / Print Deliverable variables */}
                <div className="p-5 bg-white/[0.01] border border-white/5 rounded-2xl flex flex-col gap-3">
                  <span className="font-sans text-[11px] font-bold text-[#E53935] tracking-widest uppercase">
                    Standard Design Deliverables
                  </span>
                  <div className="grid sm:grid-cols-2 gap-3 mt-1">
                    {selectedService.extendedDetails.map((detail, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start text-xs text-zinc-300">
                        <FileText className="w-4 h-4 text-[#E53935] shrink-0 mt-0.5" />
                        <span className="leading-relaxed font-normal">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Lower action drawer */}
              <div className="border-t border-white/5 pt-6 flex sm:flex-row flex-col justify-between sm:items-center gap-4">
                <span className="font-sans text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">
                  Sovereign land calibration standard
                </span>
                <button
                  onClick={() => {
                    setSelectedService(null);
                    window.history.pushState({}, "", "/contact");
                    window.scrollTo({ top: 0 });
                  }}
                  className="px-6 py-3 rounded-lg bg-[#E53935] hover:bg-[#c62828] text-white font-sans text-xs uppercase tracking-widest font-extrabold text-center transition-colors"
                >
                  Book Site Demarcation
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
