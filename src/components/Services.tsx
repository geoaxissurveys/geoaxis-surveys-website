import { useState } from "react";
import {
  Compass,
  Grid,
  Ruler,
  Map,
  Layers,
  Activity,
  CheckSquare,
  HardHat,
  PenTool,
  Check,
  X,
  ArrowRight,
  Info
} from "lucide-react";
import { ServiceType } from "../types";

const SERVICES_DATA: ServiceType[] = [
  {
    id: "total-station",
    title: "Total Station Survey",
    description: "We use digital electronic Total Stations operated by a professional surveyor on a tripod to capture the exact coordinates of your site bounds and corners, giving your architect error-free data.",
    icon: "Compass",
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000",
    extendedDetails: [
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
    icon: "Grid",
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
    icon: "Ruler",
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
    icon: "Map",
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
    icon: "Layers",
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
    icon: "Activity",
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
    icon: "CheckSquare",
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
    icon: "HardHat",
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
  },
  {
    id: "autocad-drafting",
    title: "AutoCAD Drafting",
    description: "Converting high-precision field data into structured DWG files, contour layouts, and plans.",
    icon: "PenTool",
    imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1000",
    extendedDetails: [
      "Standard and customized CAD drawings (DWG/DXF/PDF)",
      "High-resolution 2D master layouts",
      "Contour slice elevation section plotting",
      "Land subdivision and layout engineering drafts"
    ],
    siteProcess: [
      "Phase 1: Geodetic Raw Data Review – Transforming coordinate data files (.TXT, .CSV, .RAW) into clean engineering tables.",
      "Phase 2: Cadastral Alignment Drafting – Drawing site parcel vectors, buildings, and landscape parameters using exact scale layers.",
      "Phase 3: Contour & Level Modeling – Computing topographic elevation curves and connecting elevations digitally.",
      "Phase 4: Deliverable Export Review – Exporting validated.DWG and .DXF master layout archives matching standard engineering layouts."
    ]
  }
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);

  // Helper to map icon name to Lucide Component with highly stylized styling
  const renderIcon = (iconName: string, className: string = "w-5 h-5") => {
    switch (iconName) {
      case "Compass":
        return <Compass className={className} />;
      case "Grid":
        return <Grid className={className} />;
      case "Ruler":
        return <Ruler className={className} />;
      case "Map":
        return <Map className={className} />;
      case "Layers":
        return <Layers className={className} />;
      case "Activity":
        return <Activity className={className} />;
      case "CheckSquare":
        return <CheckSquare className={className} />;
      case "HardHat":
        return <HardHat className={className} />;
      case "PenTool":
        return <PenTool className={className} />;
      default:
        return <Compass className={className} />;
    }
  };

  const handleInquire = (serviceId: string) => {
    // Fill-in the inquiry subject in the contact form naturally & close modal & scroll
    const contactFormInquiry = document.getElementById("service-required");
    if (contactFormInquiry) {
      (contactFormInquiry as HTMLSelectElement).value = serviceId;
    }
    
    // Also try checking the textarea or setting up standard fields
    const contactMessage = document.getElementById("message");
    const activeData = SERVICES_DATA.find(s => s.id === serviceId);
    if (contactMessage && activeData) {
      (contactMessage as HTMLTextAreaElement).value = `We are interested in your commercial "${activeData.title}" workflows. Please schedule an engineering consultation.`;
    }

    setSelectedService(null);

    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="relative py-32 overflow-hidden bg-[#111111] border-t border-white/5">
      
      {/* Immersive background graphic of modern surveying & construction activity */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000"
          alt="Modern construction layout and geodetic measurements"
          className="w-full h-full object-cover object-center scale-100 opacity-20 filter brightness-[0.3]"
        />
        <div className="absolute inset-0 bg-[#111111]/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-transparent to-[#111111]" />
        <div className="absolute inset-0 fine-grid opacity-15 pointer-events-none" />
      </div>

      {/* Soft gradient spotlights for premium lighting */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#E53935]/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-[#E53935]/5 blur-[150px] pointer-events-none z-0" />

      {/* Topographic contour map vectors and fine dot grid pattern with precise 3.5% opacity */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none z-0 overflow-hidden mix-blend-overlay">
        <svg id="topographic-pattern" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <pattern id="dot-grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#ffffff" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dot-grid-pattern)" />
          {/* Geodetic engineering contour rings */}
          <path d="M -100 100 C 300 150, 400 -50, 800 125 C 1200 300, 900 680, 1500 500" fill="none" stroke="#ffffff" strokeWidth="1" />
          <path d="M -100 220 C 350 250, 450 50, 850 225 C 1250 400, 950 780, 1500 620" fill="none" stroke="#ffffff" strokeWidth="1" />
          <path d="M -100 340 C 400 350, 500 150, 900 325 C 1300 500, 1000 880, 1500 740" fill="none" stroke="#ffffff" strokeWidth="1" />
          <path d="M -100 460 C 450 450, 550 250, 950 425 C 1350 600, 1050 980, 1500 860" fill="none" stroke="#ffffff" strokeWidth="1" />
          <path d="M -100 580 C 500 550, 600 350, 1000 525 C 1400 700, 1100 1080, 1500 980" fill="none" stroke="#ffffff" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Core typography header aligned clean & editorial */}
        <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E53935]/15 border border-[#E53935]/30 mb-4 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#E53935]" />
            <span className="font-sans text-[10px] font-bold tracking-widest text-[#E53935] uppercase">
              GEODETIC STANDARDS &amp; ANALYSIS
            </span>
          </div>
          
          <h2 id="services-header" className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Professional Surveying Services
          </h2>
          
          <p className="font-sans text-xs sm:text-sm text-slate-300 max-w-xl mt-4 leading-relaxed font-normal">
            Accurate engineering solutions powered by advanced surveying technology. Establishing certain benchmarks for premier structural development.
          </p>
          <div className="h-[2px] w-12 bg-[#E53935] mt-6" />
        </div>

        {/* Re-designed elegant compact grid layout (reduced by ~35% size) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 justify-items-stretch">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="group relative bg-[#1E293B]/45 hover:bg-[#1E293B]/85 border border-slate-800 hover:border-[#E53935]/40 p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 shadow-md hover:shadow-[0_4px_25px_rgba(229,57,53,0.12)] hover:-translate-y-1"
            >
              <div className="flex flex-col gap-4">
                {/* Premium Icon Wrapper */}
                <div className="w-10 h-10 bg-[#E53935]/10 text-[#E53935] border border-[#E53935]/25 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:bg-[#E53935] group-hover:text-white group-hover:border-transparent shrink-0">
                  {renderIcon(service.icon, "w-4 h-4")}
                </div>

                {/* Service Details */}
                <div>
                  <h3 className="font-sans text-base font-bold text-white tracking-wide group-hover:text-[#E53935] transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="font-sans text-xs text-slate-400 line-clamp-2 leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Minimalist Learn More CTA trigger link */}
              <div className="mt-5 pt-3 border-t border-slate-800/60 flex items-center justify-between">
                <button
                  onClick={() => setSelectedService(service)}
                  id={`btn-learn-more-${service.id}`}
                  className="inline-flex items-center gap-1 text-[10px] font-sans font-bold tracking-widest text-[#E53935] group-hover:text-white transition-colors duration-200 uppercase cursor-pointer"
                >
                  Learn More 
                  <ArrowRight className="w-3 h-3 text-[#E53935] group-hover:text-white transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <div className="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-[#E53935] transition-colors" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Corporate Editorial Floating Side Panel / Modal Drawer */}
      {selectedService && (
        <div id="service-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-end p-0 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          
          {/* Backdrop Closer */}
          <div className="absolute inset-0 cursor-default" onClick={() => setSelectedService(null)} />

          {/* Right Floating Drawer Side Panel */}
          <div
            id="service-detail-modal"
            className="relative w-full max-w-2xl h-full sm:h-fit sm:max-h-[95vh] bg-[#111111] border-l sm:border border-slate-800 text-white flex flex-col justify-between overflow-y-auto z-10 shadow-2xl p-6 sm:p-8 sm:rounded-2xl animate-in slide-in-from-right duration-300"
          >
            
            {/* Upper Action/Header Closer Row */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="bg-[#E53935]/10 border border-[#E53935]/25 text-[#E53935] p-2 rounded-lg">
                  {renderIcon(selectedService.icon, "w-4 h-4")}
                </div>
                <span className="font-sans text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                  Technical Specifications Overview
                </span>
              </div>
              <button
                onClick={() => setSelectedService(null)}
                className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors border border-white/5"
                aria-label="Close details panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body Info content */}
            <div className="flex flex-col gap-6">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#E53935] uppercase block mb-1">
                  Active Survey Framework
                </span>
                <h3 className="font-sans text-2xl font-black text-white leading-tight">
                  {selectedService.title}
                </h3>
              </div>

              {/* Cover Image */}
              {selectedService.imageUrl && (
                <div className="relative h-48 sm:h-60 rounded-xl overflow-hidden border border-white/5 shadow-inner">
                  <img
                    src={selectedService.imageUrl}
                    alt={`${selectedService.title} On-site execution`}
                    className="w-full h-full object-cover object-center filter brightness-[0.8] saturate-[1.1] transition-all"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-black/75 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[9px] font-sans font-bold text-[#E53935] uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live Field Operations View
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-sans text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Analytical Process Description
                </h4>
                <p className="font-sans text-xs text-slate-300 leading-relaxed font-normal">
                  {selectedService.description}
                </p>
              </div>

              {/* On-site process */}
              {selectedService.siteProcess && selectedService.siteProcess.length > 0 && (
                <div className="flex flex-col gap-3">
                  <span className="font-sans text-[11px] font-bold text-[#E53935] tracking-widest uppercase">
                    On-Site Site Processing Workflow
                  </span>
                  <div className="flex flex-col gap-4 relative pl-4 border-l border-white/5">
                    {selectedService.siteProcess.map((stepStr, idx) => {
                      const splitIndex = stepStr.indexOf(" – ");
                      const title = splitIndex !== -1 ? stepStr.substring(0, splitIndex) : `Phase ${idx + 1}`;
                      const detail = splitIndex !== -1 ? stepStr.substring(splitIndex + 3) : stepStr;
                      
                      return (
                        <div key={idx} className="relative flex flex-col gap-1 text-xs">
                          <div className="absolute -left-[23px] top-1 w-2.5 h-2.5 rounded-full bg-[#E53935] border border-black shadow" />
                          <div className="font-sans font-extrabold text-white uppercase tracking-wider text-[10px] flex items-center gap-1.5">
                            <span className="text-[#E53935] bg-[#E53935]/10 border border-[#E53935]/20 px-1.5 py-0.5 rounded text-[9px]">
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
              )}

              {/* Dynamic Deliverables Points Group */}
              <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl flex flex-col gap-3">
                <span className="font-sans text-[11px] font-bold text-[#E53935] tracking-widest uppercase">
                  Key Deliverables &amp; Site Actions
                </span>
                <ul className="flex flex-col gap-2.5">
                  {selectedService.extendedDetails.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className="leading-normal font-sans font-normal">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Disclaimer calibration note */}
              <div className="flex items-start gap-2 p-3 bg-blue-950/15 border border-blue-900/25 rounded-lg text-slate-400 text-[11px] font-sans">
                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  All metrics adhere tightly to ISO &amp; state authority guidelines. Standardized data export includes raw coordinate points and compatible CAD models.
                </span>
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="mt-8 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => handleInquire(selectedService.id)}
                className="w-full text-center py-3.5 text-xs font-sans tracking-widest text-white bg-[#E53935] hover:bg-red-700 transition-all font-bold uppercase rounded-lg shadow-md cursor-pointer"
              >
                Inquire &amp; Book Consultation
              </button>
              <button
                onClick={() => setSelectedService(null)}
                className="w-full text-center py-3.5 text-xs font-sans tracking-widest text-slate-300 border border-slate-800 hover:bg-slate-800 transition-all font-bold uppercase rounded-lg cursor-pointer"
              >
                Go Back
              </button>
            </div>

          </div>

        </div>
      )}

    </section>
  );
}
