import React, { useState, useEffect } from "react";
import { Compass, MapPin, Cpu, Eye, X, CheckSquare, Sparkles } from "lucide-react";
import { ProjectType, dbProjectType } from "../types";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";

const STATIC_PROJECTS: ProjectType[] = [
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
  },
  {
    id: "siri-nature-roost",
    title: "Siri Nature Roost As-Built Survey",
    location: "Chikkamagaluru, Karnataka",
    description: "Completed full topographic as-built documentation of luxury resort cabins and structures nested in dense foliage to outline precise coordinates, structural boundaries, and environmental preservation maps.",
    imageUrl: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=1200&h=800",
    equipmentUsed: ["Robotic Reflectorless Total Station", "AutoCAD Civil 3D Map Suite", "Vertical Laser Plumb"]
  },
  {
    id: "bengaluru-surveys",
    title: "Multiple Survey Projects Across Bengaluru",
    location: "Bengaluru, Karnataka",
    description: "Successfully carried out commercial layout marking, continuous construction support, boundary mapping, and structural verification for prestigious residential high-rises and commercial complexes under development.",
    imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200&h=800",
    equipmentUsed: ["Leica FlexLine Series TS Suite", "Dumpy Level elevation rigs", "AutoCAD Layout Markups"]
  }
];

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null);
  const [dbProjects, setDbProjects] = useState<ProjectType[]>([]);
  const [filter, setFilter] = useState<"All" | "Static" | "Realtime">("All");

  useEffect(() => {
    // Stream real-time projects from firestore & map them to ProjectType (sanitized for public security)
    const unsubscribe = onSnapshot(collection(db, "projects"), (snapshot) => {
      const items: ProjectType[] = [];
      snapshot.forEach((docSnap) => {
        const item = docSnap.data() as dbProjectType;
        
        // Show only completed projects as Landmark Projects on the public website
        if (item.status === "Completed") {
          // Strict boundary sanitization according to guidelines
          items.push({
            id: item.id || docSnap.id,
            title: item.name,
            location: item.location || "Karnataka, India",
            description: item.description || "High-accuracy land outline validation and engineering verification.",
            imageUrl: item.coverImage || STATIC_PROJECTS[0].imageUrl,
            equipmentUsed: item.equipmentUsed ? [item.equipmentUsed] : ["Leica FlexLine Series TS"]
          });
        }
      });
      setDbProjects(items);
    }, (error) => {
      console.warn("Firestore public project fetch constrained or offline:", error);
    });

    return () => unsubscribe();
  }, []);

  // Combine static and DB projects uniquely
  const allProjects = [...dbProjects];
  // Append static ones if their ID is not present
  STATIC_PROJECTS.forEach((p) => {
    if (!allProjects.some((dbP) => dbP.id === p.id)) {
      allProjects.push(p);
    }
  });

  const getFilteredProjects = () => {
    if (filter === "Static") {
      return allProjects.filter((p) => STATIC_PROJECTS.some((sp) => sp.id === p.id));
    }
    if (filter === "Realtime") {
      return allProjects.filter((p) => dbProjects.some((dbp) => dbp.id === p.id));
    }
    return allProjects;
  };

  const filteredProjects = getFilteredProjects();

  return (
    <div className="py-24 sm:py-32 bg-[#111111] text-zinc-300 min-h-screen relative overflow-hidden">
      
      {/* Background radial overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-20 right-10 w-96 h-96 bg-[#E53935]/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-20 w-[450px] h-[450px] bg-zinc-800/[0.05] rounded-full blur-[150px]" />
        <div className="absolute inset-0 fine-grid opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full animate-fade-in">
        
        {/* Page Header */}
        <div className="text-left mb-16 max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <Compass className="w-4 h-4 text-[#E53935]" />
            <span className="font-sans text-xs text-[#E53935] tracking-widest uppercase font-bold">
              Engineering Field Portfolios
            </span>
          </div>
          <h1 className="font-sans text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
            Approved <br />
            <span className="text-[#E53935]">Landmark Projects</span>
          </h1>
          <p className="font-sans text-sm sm:text-lg text-zinc-400 mt-6 leading-relaxed max-w-2xl">
            A secure, localized catalogue of high-accuracy surveying portfolios delivered throughout Karnataka. Coordinates, personnel names, and inner drawings are kept strictly private for landowner security.
          </p>
          <div className="h-[2px] w-24 bg-[#E53935] mt-8" />
        </div>

        {/* Dynamic Filtering Sub-Menu */}
        <div className="flex flex-wrap gap-3 mb-12">
          <button
            onClick={() => setFilter("All")}
            className={`px-5 py-2.5 rounded-xl font-sans text-xs tracking-wider uppercase font-bold transition-all ${
              filter === "All"
                ? "bg-[#E53935] text-white shadow-lg shadow-[#E53935]/25"
                : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            All Portfolios ({allProjects.length})
          </button>
          <button
            onClick={() => setFilter("Static")}
            className={`px-5 py-2.5 rounded-xl font-sans text-xs tracking-wider uppercase font-bold transition-all ${
              filter === "Static"
                ? "bg-[#E53935] text-white shadow-lg shadow-[#E53935]/25"
                : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            Sovereign Static Surveys ({STATIC_PROJECTS.length})
          </button>
          {dbProjects.length > 0 && (
            <button
              onClick={() => setFilter("Realtime")}
              className={`px-5 py-2.5 rounded-xl font-sans text-xs tracking-wider uppercase font-bold transition-all ${
                filter === "Realtime"
                  ? "bg-[#E53935] text-white shadow-lg shadow-[#E53935]/25"
                  : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              Live Synced Handouts ({dbProjects.length})
            </button>
          )}
        </div>

        {/* Projects Cards Layout Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-2xl overflow-hidden group hover:shadow-2xl transition-all duration-500 flex flex-col h-full relative"
            >
              {/* Cover view with location */}
              <div className="h-64 sm:h-72 overflow-hidden relative border-b border-white/5">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 filter brightness-75"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                
                {/* Location overlay */}
                <div className="absolute bottom-4 left-4 bg-[#111111]/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-[10px] font-sans font-bold text-[#E53935] flex items-center gap-1.5">
                  <MapPin className="w-3 h-3" />
                  {project.location}
                </div>
              </div>

              {/* Description card details */}
              <div className="p-6 sm:p-8 flex flex-col justify-between grow">
                <div>
                  <h3 className="font-sans text-white text-xl sm:text-2xl font-bold tracking-tight mb-3 group-hover:text-[#E53935] transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 font-sans text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/5 flex flex-wrap gap-2 items-center">
                  <span className="font-sans text-[10px] font-bold text-zinc-500 uppercase tracking-widest shrink-0">
                    Approved Gear:
                  </span>
                  {project.equipmentUsed.map((eq, i) => (
                    <span
                      key={i}
                      className="font-sans text-[9px] font-semibold text-zinc-300 border border-white/5 px-2.5 py-1 rounded-md bg-[#111111]"
                    >
                      {eq}
                    </span>
                  ))}
                  <div className="ml-auto">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="bg-white/[0.03] border border-white/10 text-white hover:bg-[#E53935] hover:border-transparent p-2.5 rounded-xl cursor-pointer transition-colors"
                      title="Inspect coordinates and logistics details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Minimalist interactive detail inspection modal */}
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-300"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="relative w-full max-w-xl bg-[#111111] border border-white/10 rounded-2xl overflow-hidden p-6 sm:p-8 text-white flex flex-col gap-6 shadow-2xl animate-in zoom-in-95 duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[#E53935]" />
                  <span className="font-sans text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Security-Shielded Portfolio
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-full hover:bg-white/5 text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Photo */}
              <div className="h-48 rounded-xl overflow-hidden relative">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-center filter brightness-90 saturate-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 bg-black/85 backdrop-blur-sm border border-white/10 px-2.5 py-1 rounded-full text-[9px] font-sans font-bold text-[#E53935] flex items-center gap-1.5 shadow">
                  <CheckSquare className="w-3 h-3 text-emerald-400" />
                  India Standard Verification Checked
                </div>
              </div>

              {/* Title & Details */}
              <div>
                <span className="text-[10px] font-sans font-bold text-zinc-500 uppercase tracking-widest block mb-1">
                  {selectedProject.location}
                </span>
                <h3 className="font-sans text-lg sm:text-xl font-extrabold text-white leading-snug">
                  {selectedProject.title}
                </h3>
                <p className="text-zinc-400 text-xs sm:text-sm mt-3 leading-relaxed font-normal">
                  {selectedProject.description}
                </p>
              </div>

              {/* Equipment list box */}
              <div className="bg-white/[0.01] border border-white/5 p-4 rounded-xl">
                <span className="font-sans text-[10px] font-bold text-[#E53935] uppercase tracking-widest block mb-2">
                  Calibrated Hardware Used
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.equipmentUsed.map((eq, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-sans font-medium text-white bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-md border border-white/5"
                    >
                      {eq}
                    </span>
                  ))}
                </div>
              </div>

              {/* Lower legal boundary warning stating sanitized info */}
              <div className="text-[10px] font-sans text-zinc-500 leading-normal border-t border-white/5 pt-4">
                Disclaimer: Detailed physical UTM grid coordinate lines, local boundary land numbers, and landowner identity specifications are filtered out under GeoAxis public data protection guidelines.
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
