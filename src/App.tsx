/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ArrowUp, MessageSquare } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Multi-page layout imports
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ProjectsPage from "./pages/ProjectsPage";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";
import FAQPage from "./pages/FAQPage";

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", handleLocationChange);
    
    // Overriding pushState logic to make navigation interactive
    const originalPushState = window.history.pushState;
    window.history.pushState = function(...args) {
      originalPushState.apply(this, args);
      handleLocationChange();
    };

    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.history.pushState = originalPushState;
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#111111] text-zinc-100 relative">
      
      {/* Background Ambient Static Gradients for continuous deep color depth */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-[#E53935]/[0.02] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-zinc-800/[0.05] rounded-full blur-[180px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation bar */}
        <Header />

        {/* Core page segments mapping */}
        <main className="grow">
          {(() => {
            switch (currentPath) {
              case "/about":
                return <AboutPage />;
              case "/services":
                return <ServicesPage />;
              case "/projects":
                return <ProjectsPage />;
              case "/gallery":
                return <GalleryPage />;
              case "/contact":
                return <ContactPage />;
              case "/faq":
                return <FAQPage />;
              case "/":
              default:
                return <Home />;
            }
          })()}
        </main>

        {/* Footer info segment */}
        <Footer />
      </div>

      {/* Floating interactive action widgets */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Scroll back to top with luxury dark aesthetic */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="p-3.5 rounded-full bg-white/[0.03] hover:bg-[#E53935] text-white transition-all shadow-2xl backdrop-blur-md border border-white/10 hover:border-transparent cursor-pointer animate-in fade-in slide-in-from-bottom-2 duration-300"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
        
        {/* Quick WhatsApp chat bubble */}
        <a
          href="https://wa.me/918105025743?text=Hi%20GeoAxis%20Surveys,%20I'm%20looking%20for%20surveying%20solutions%20for%20my%20site."
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 rounded-full bg-black border border-[#E53935]/40 text-[#E53935] hover:bg-[#E53935] hover:text-white hover:border-[#E53935] transition-all duration-300 shadow-2xl flex items-center justify-center cursor-pointer relative group"
          aria-label="Chat on WhatsApp"
        >
          {/* Elegant pulsing background ring */}
          <span className="absolute inset-0 rounded-full bg-[#E53935]/30 animate-pulse scale-110 pointer-events-none" />
          <MessageSquare className="w-5 h-5" />
          <span className="absolute right-full mr-3 bg-black/90 backdrop-blur-md border border-[#E53935]/25 px-3.5 py-1.5 text-[10px] whitespace-nowrap text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none uppercase tracking-widest leading-none flex items-center gap-1.5 shadow-xl">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E53935] animate-pulse" />
            WhatsApp Hotline
          </span>
        </a>
      </div>

    </div>
  );
}
