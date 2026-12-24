import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import GeoAxisChatbot from "./components/GeoAxisChatbot";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ProjectsPage from "./pages/ProjectsPage";
import EquipmentPage from "./pages/EquipmentPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

let lenisInstance: Lenis | null = null;

function scrollToTarget(hash: string) {
  if (hash) {
    const target = document.getElementById(hash.replace("#", ""));
    if (target) {
      if (lenisInstance) lenisInstance.scrollTo(target, { offset: -90 });
      else target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
  }
  if (lenisInstance) lenisInstance.scrollTo(0, { immediate: true });
  else window.scrollTo({ top: 0, behavior: "instant" });
}

/** Buttery smooth scrolling (skipped when the visitor prefers reduced motion). */
function SmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      prevent: (node: HTMLElement) =>
        !!node.closest('[role="dialog"], [data-lenis-prevent], .overflow-y-auto'),
    });
    lenisInstance = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisInstance = null;
    };
  }, [reduce]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const reduce = useReducedMotion();

  // Same-page hash changes (e.g. /services#topographical) scroll without a page transition.
  useEffect(() => {
    if (location.hash) {
      const t = window.setTimeout(() => scrollToTarget(location.hash), 80);
      return () => window.clearTimeout(t);
    }
  }, [location.hash]);

  return (
    <AnimatePresence mode="wait" onExitComplete={() => scrollToTarget(window.location.hash)}>
      <motion.div
        key={location.pathname}
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
        exit={reduce ? undefined : { opacity: 0, y: -12, transition: { duration: 0.22, ease: [0.4, 0, 1, 1] } }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/equipment" element={<EquipmentPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <div className="w-full min-h-screen flex flex-col bg-transparent text-[#F5EFE9]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="w-full grow">
          <AnimatedRoutes />
        </main>

        <Footer />
        <WhatsAppFloat />
        <GeoAxisChatbot />
      </div>
    </BrowserRouter>
  );
}
