import React, { useState } from "react";
import { Compass, Eye, X, ZoomIn, FileText, CheckCircle2 } from "lucide-react";

interface GalleryItem {
  id: string;
  category: "Instruments" | "On-Site" | "AutoCAD";
  title: string;
  location: string;
  imageUrl: string;
  description: string;
}

const GALLERY_DATA: GalleryItem[] = [
  {
    id: "instrument-1",
    category: "Instruments",
    title: "Leica TS07 Total Station",
    location: "Kanakapura Field Calibration",
    imageUrl: "https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&q=80&w=1200",
    description: "Highly calibrated electronic Total Station with liquid compensators, measuring physical site points with sub-second angular sensitivity."
  },
  {
    id: "site-1",
    category: "On-Site",
    title: "Civil Column Stakeout Checking",
    location: "Bengaluru Tech Park Zone",
    imageUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200",
    description: "Our field coordinator inspecting physical alignment offsets and staking positions against coordinate templates."
  },
  {
    id: "autocad-1",
    category: "AutoCAD",
    title: "Topographic Grid Compilation",
    location: "GeoAxis Bengaluru CAD Lab",
    imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1200",
    description: "Processing raw 3D coordinate point registers into structured layers, displaying roads, structures, trees, and elevations on a unified drafting map."
  },
  {
    id: "instrument-2",
    category: "Instruments",
    title: "Prism Reflector Target Calibration",
    location: "Survey Department MSL Reference",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200",
    description: "Continuous wave laser reflection target setups calibrated to ensure maximum distance measurement accuracy."
  },
  {
    id: "site-2",
    category: "On-Site",
    title: "Excavation Grid marking",
    location: "Harohalli Institutional Zone",
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200",
    description: "Layout staking of major structural footings, column center-lines, and deep foundation areas prior to brickwork."
  },
  {
    id: "autocad-2",
    category: "AutoCAD",
    title: "3D Digital Slope Contour Elevation",
    location: "Chikkamagaluru Valley Contours",
    imageUrl: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=1200",
    description: "AutoCAD contour interval mappings showing terrain drop vectors for drainage gradients and slope integrity planning."
  },
  {
    id: "site-3",
    category: "On-Site",
    title: "Infrastructure Bridge Layout Support",
    location: "Ballari District Elevations",
    imageUrl: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=1200",
    description: "Establishing structural leveling benchmarks on major abutments, utilizing digital automatic levels to eliminate skews."
  },
  {
    id: "autocad-3",
    category: "AutoCAD",
    title: "As-Built DWG Layer Validation",
    location: "Developer Handovers",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    description: "Direct overlay comparison mapping completed structural perimeters against municipal permit plans to guarantee design compliance."
  }
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Instruments" | "On-Site" | "AutoCAD">("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories: ("All" | "Instruments" | "On-Site" | "AutoCAD")[] = [
    "All",
    "Instruments",
    "On-Site",
    "AutoCAD"
  ];

  const filteredGallery = selectedCategory === "All"
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === selectedCategory);

  return (
    <div className="py-24 sm:py-32 bg-[#111111] text-zinc-300 min-h-screen relative overflow-hidden">
      
      {/* Background gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-24 right-10 w-96 h-96 bg-[#E53935]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-24 left-10 w-96 h-96 bg-zinc-800/10 rounded-full blur-[150px]" />
        <div className="absolute inset-0 fine-grid opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Page Header */}
        <div className="text-left mb-16 max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <Compass className="w-4 h-4 text-[#E53935]" />
            <span className="font-sans text-xs text-[#E53935] tracking-widest uppercase font-bold">
              Visual Survey Registrations
            </span>
          </div>
          <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
            Field Operations <br />
            <span className="text-[#E53935]">Photo Gallery</span>
          </h1>
          <p className="font-sans text-sm sm:text-lg text-zinc-400 mt-6 leading-relaxed max-w-2xl">
            Real field photographs tracing active Total Station setups, on-site column markings, detailed AutoCAD topographical drafts, and optical auto-level grade control loops.
          </p>
          <div className="h-[2px] w-24 bg-[#E53935] mt-8" />
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-10 border-b border-white/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#E53935] text-white shadow-lg shadow-[#E53935]/20"
                  : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Responsive Masonry / Bento Photo Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxItem(item)}
              className="group bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden hover:border-[#E53935]/30 hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col relative h-full"
            >
              {/* Image box */}
              <div className="relative h-64 overflow-hidden border-b border-white/5">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 filter brightness-90 saturate-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                {/* Category tags overlay */}
                <span className="absolute top-4 left-4 bg-black/85 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[9px] font-sans font-bold text-[#E53935] uppercase tracking-wider">
                  {item.category}
                </span>

                {/* Zoom indicator icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="w-12 h-12 rounded-full bg-black/75 border border-white/10 text-[#E53935] flex items-center justify-center shadow">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Description box */}
              <div className="p-6 flex flex-col justify-between grow">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-sans font-bold text-zinc-500 block mb-1">
                    {item.location}
                  </span>
                  <h3 className="font-sans text-white text-lg font-bold group-hover:text-[#E53935] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 font-sans text-xs mt-2 leading-relaxed font-normal line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Lightbox full scale photo dialog overlay */}
        {lightboxItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-300"
            onClick={() => setLightboxItem(null)}
          >
            <div
              className="relative w-full max-w-4xl bg-[#111111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col gap-5 p-4 sm:p-6 animate-in zoom-in-95 duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Header block */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[#E53935] bg-[#E53935]/15 border border-[#E53935]/20 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">
                    {lightboxItem.category}
                  </span>
                  <span className="font-sans text-xs text-zinc-400 font-medium">
                    {lightboxItem.location}
                  </span>
                </div>
                <button
                  onClick={() => setLightboxItem(null)}
                  className="p-1.5 rounded-full hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Large Image display */}
              <div className="relative max-h-[60vh] rounded-xl overflow-hidden border border-white/5">
                <img
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.title}
                  className="w-full h-full max-h-[60vh] object-contain object-center filter brightness-95"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text Description board */}
              <div className="px-2">
                <h3 className="font-sans text-white text-xl font-black mb-2">
                  {lightboxItem.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                  {lightboxItem.description}
                </p>
              </div>

              {/* Security lock verification badge */}
              <div className="border-t border-white/5 pt-4 text-[10px] text-zinc-500 font-sans flex items-center justify-between">
                <span>Precision Calibration Standard Archive</span>
                <span className="flex items-center gap-1.5 text-[#E53935] font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  India Standard Verification Checked
                </span>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
