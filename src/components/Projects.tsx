import { useState, useEffect } from "react";
import { MapPin, Compass, Cpu, Calendar, ShieldCheck, Eye, X } from "lucide-react";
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

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null);
  const [dbProjects, setDbProjects] = useState<ProjectType[]>([]);

  useEffect(() => {
    // Stream real-time projects from firestore & map them to ProjectType (sanitized for public security)
    const unsubscribe = onSnapshot(collection(db, "projects"), (snapshot) => {
      const items: ProjectType[] = [];
      snapshot.forEach((docSnap) => {
        const item = docSnap.data() as dbProjectType;
        
        // Show only completed projects as Landmark Projects on the public website
        if (item.status === "Completed") {
          // Strict boundary sanitization according to Section 6
          // Exclude all coordinates, logs, notes, and employee names
          items.push({
            id: item.id || docSnap.id,
            title: item.name,
            location: item.location || "Karnataka, India",
            description: item.description, // high-level summary paragraph
            imageUrl: item.coverImage || STATIC_PROJECTS[0].imageUrl,
            // equipment only, no employee names or inner logs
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

  return (
    <section id="projects" className="py-32 relative bg-[#111111] overflow-hidden border-t border-white/5">
      {/* Immersive background parallax texture layer */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=2000"
          alt="Infrastructure layout bridge"
          className="w-full h-full object-cover object-center scale-100 opacity-15 filter brightness-[0.25]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-[#111111]/90 to-[#111111]" />
        <div className="absolute inset-0 fine-grid opacity-15 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full animate-fade-in">
        
        {/* Header section in premium editorial style */}
        <div className="max-w-2xl mb-20">
          <span className="font-sans text-xs text-[#E53935] tracking-widest uppercase font-bold block mb-2">
            Realized Works Showcase
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
            Our Landmark Projects
          </h2>
          <div className="h-[2px] w-16 bg-[#E53935] mt-5 mb-6" />
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Real surveying solutions executed for leading enterprise clients across locations in Karnataka. We operate with zero margin for error in complex layouts.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid sm:grid-cols-2 gap-8 lg:gap-10">
          {allProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white/[0.02] rounded-2xl overflow-hidden border border-white/10 flex flex-col justify-between group transition-all duration-500 hover:border-[#E53935]/40 hover:bg-white/[0.04] hover:shadow-[0_12px_40px_rgba(229,57,53,0.15)] hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-black/40">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 pointer-events-none"
                />

                {/* Location indicator chip with premium glass overlay */}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 flex items-center gap-2 shadow-lg max-w-[85%] truncate">
                  <MapPin className="w-3.5 h-3.5 text-[#E53935] shrink-0" />
                  <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-white truncate">
                    {project.location}
                  </span>
                </div>

                {/* Elegant overlay layer */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer"
                >
                  <button className="flex items-center gap-2 bg-[#E53935] hover:bg-[#c62828] text-white font-sans text-xs uppercase px-5 py-3 rounded-lg font-bold tracking-widest transition-all duration-300 shadow-xl cursor-pointer">
                    <Eye className="w-4 h-4" />
                    Inspect Details
                  </button>
                </div>
              </div>

              {/* Text detail body */}
              <div className="p-6 md:p-8 flex flex-col justify-between grow">
                <div className="flex flex-col gap-3">
                  <span className="font-sans text-[9px] font-bold text-[#E53935] tracking-widest uppercase">
                    FIELD LOG RECORDED
                  </span>
                  <h3 className="font-sans font-bold text-lg md:text-xl text-white group-hover:text-[#E53935] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Micro tech indicators */}
                <div className="mt-8 pt-4 border-t border-white/5 flex flex-wrap gap-4 items-center justify-between text-zinc-500 font-sans text-[10px] font-bold">
                  <div className="flex items-center gap-1.5 text-zinc-400">
                    <Compass className="w-3.5 h-3.5 text-[#E53935]" />
                    <span>CALIBRATED TS SETUP</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>DOUBLE-CHECK APPROVED</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Lightbox Modal utilizing the beautiful premium glassmorphism styling */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-[#111111] border border-white/10 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative text-white">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 hover:bg-[#E53935] text-white transition-all border border-white/10 shadow-lg cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid md:grid-cols-12">
                
                {/* Widescreen image */}
                <div className="md:col-span-12 h-56 relative bg-black">
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                </div>

                {/* Content info panel */}
                <div className="md:col-span-12 p-8 flex flex-col justify-between">
                  <div className="flex flex-col gap-4">
                    
                    {/* Location Tag */}
                    <div className="flex items-center gap-2 text-[#E53935] font-sans text-xs font-bold uppercase tracking-wider">
                      <MapPin className="w-4 h-4" />
                      <span>{selectedProject.location}</span>
                    </div>

                    <h3 className="font-sans font-black text-2xl text-white">
                      {selectedProject.title}
                    </h3>

                    <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                      {selectedProject.description}
                    </p>

                    {/* Technical details equipment panel */}
                    <div className="mt-2 p-5 bg-white/[0.02] border border-white/5 rounded-xl flex flex-col gap-3">
                      <div className="flex items-center gap-1.5 font-sans text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
                        <Cpu className="w-3.5 h-3.5 text-[#E53935]" />
                        <span>Core Surveying Rig Instrumentation</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.equipmentUsed.map((equip, idx) => (
                          <span
                            key={idx}
                            className="bg-black/40 text-zinc-300 font-sans text-[10.5px] font-bold px-3 py-1.5 rounded-lg border border-white/5"
                          >
                            {equip}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Modal action buttons */}
                  <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-sans text-[11px] text-zinc-400 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>COORDINATE VERIFIED: 2026</span>
                    </div>
                    <button
                      onClick={() => {
                        const contactFormInquiry = document.getElementById("message");
                        if (contactFormInquiry) {
                          (contactFormInquiry as HTMLTextAreaElement).value = `We would like to request a consultation similar to: "${selectedProject.title}" in ${selectedProject.location}.`;
                        }
                        setSelectedProject(null);
                        const contactSec = document.getElementById("contact");
                        if (contactSec) {
                          contactSec.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="text-xs font-sans tracking-widest text-[#FFFFFF] bg-[#E53935] hover:bg-[#c62828] px-5 py-3 rounded-lg font-bold uppercase transition-all shadow-md cursor-pointer"
                    >
                      Request Consultation
                    </button>
                  </div>

                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
