import React, { useState } from "react";
import { Compass, HelpCircle, ChevronDown, ChevronUp, FileText } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: 1,
    question: "What are the standard coordinate accuracy limits guaranteed by GeoAxis?",
    answer: "For electronic Total Station surveys, we maintain an angular precision tolerance of 1 to 5 seconds and a coordinate linear accuracy limit of ±1mm standard deviation. Leveling setups on concrete markers adhere to sub-millimeter elevation rules referencing Karnataka state mean sea level."
  },
  {
    id: 2,
    question: "How long does it take to deliver the complete AutoCAD DWG and PDF reports?",
    answer: "Normal site layouts under 10,000 sq ft are fully processed, double-checked, and emailed as multi-layered digital DWG files and high-resolution PDF print charts within 24 hours of completing physical field readings."
  },
  {
    id: 3,
    question: "Do you integrate old physical village or taluk survey maps into digital CAD systems?",
    answer: "Yes. Our team specializes in converting, georeferencing, and superimposing old village maps, revenue sketches, and partition deeds onto high-resolution Total Station terrain captures to verify property lines precisely."
  },
  {
    id: 4,
    question: "What ground conditions are required before the surveying crew begins operations?",
    answer: "For maximum efficiency, target perimeters and traversing sights must be cleared of thick shrubs, high waste heaps, and loose debris. This ensures our laser distance measures maintain unobstructed line-of-sight sweeps."
  },
  {
    id: 5,
    question: "How often is the surveying equipment calibrated to prevent reading drifts?",
    answer: "All Sokia and Leica Total Stations, prisms, and automatic levels undergo systematic visual and electronic calibration checks every 6 months. Additionally, our field crews perform a local backsight reference loops check before each session."
  },
  {
    id: 6,
    question: "Can GeoAxis provide permanent physical layout markers for structural columns?",
    answer: "Yes. During Layout Marking, we establish physical concrete pegs, steel offset pins, and clear paint markings on solid retaining structures. This serves as a reliable geometric reference for your excavation and masonry teams."
  }
];

export default function FAQPage() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="py-24 sm:py-32 bg-[#111111] text-zinc-300 min-h-screen relative overflow-hidden">
      
      {/* Background radial effects */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-24 left-10 w-96 h-96 bg-[#E53935]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-24 right-10 w-96 h-96 bg-zinc-800/10 rounded-full blur-[150px]" />
        <div className="absolute inset-0 fine-grid opacity-10" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 w-full animate-fade-in">
        
        {/* Page Header */}
        <div className="text-left mb-16">
          <div className="flex items-center gap-2 mb-3">
            <Compass className="w-4 h-4 text-[#E53935]" />
            <span className="font-sans text-xs text-[#E53935] tracking-widest uppercase font-bold">
              Frequently Queried Specifications
            </span>
          </div>
          <h1 className="font-sans text-3xl sm:text-5xl font-black text-white leading-tight">
            Surveying <br />
            <span className="text-[#E53935]">FAQ Guidelines</span>
          </h1>
          <p className="font-sans text-sm sm:text-base text-zinc-400 mt-6 leading-relaxed">
            Have questions about standard measurement tolerances, Taluk village map alignments, physical on-site preparations, or AutoCAD file handovers? Explore our core technical answers.
          </p>
          <div className="h-[2px] w-24 bg-[#E53935] mt-8" />
        </div>

        {/* Accordions list */}
        <div className="flex flex-col gap-4">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white/[0.01] border border-white/5 hover:border-white/10 rounded-2xl overflow-hidden transition-all duration-300 shadow-lg"
              >
                {/* Accordion trigger row */}
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.01] focus:outline-none cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <HelpCircle className={`w-5 h-5 mt-0.5 transition-colors ${isOpen ? "text-[#E53935]" : "text-zinc-500"}`} />
                    <span className="font-sans font-bold text-sm sm:text-base text-white hover:text-[#E53935] transition-colors leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div className="text-zinc-500 ml-4 shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#E53935]" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>

                {/* Accordion content dropdown with smooth state transitions */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-white/5 bg-white/[0.005] animate-fade-in">
                    <p className="font-normal">{faq.answer}</p>
                    
                    {/* Tiny standard compliance footnote inside FAQ content */}
                    <div className="mt-4 flex gap-2 items-center text-[10px] text-zinc-500">
                      <FileText className="w-3.5 h-3.5 text-[#E53935]" />
                      <span>Standard Indian Engineering Code Compliant Verification</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions block */}
        <div className="mt-16 bg-white/[0.02] border border-white/10 p-6 sm:p-8 rounded-3xl text-center flex flex-col items-center gap-4">
          <h3 className="font-sans text-lg font-bold text-white uppercase">
            Have a project coordinate question?
          </h3>
          <p className="font-sans text-xs sm:text-sm text-zinc-400 max-w-lg leading-relaxed">
            Ask our lead engineering surveyor directly about land division boundaries, topographical challenges, or site leveling projects.
          </p>
          <button
            onClick={() => {
              window.history.pushState({}, "", "/contact");
              window.scrollTo({ top: 0 });
            }}
            className="px-6 py-3 rounded-xl bg-[#E53935] hover:bg-[#c62828] text-white font-sans text-xs uppercase tracking-widest font-black transition-colors shadow"
          >
            Ask Our Expert Directly
          </button>
        </div>

      </div>
    </div>
  );
}
