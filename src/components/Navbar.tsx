import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { EASE_SMOOTH } from "./ui/Primitives";
import GeoAxisLogo from "./GeoAxisLogo";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

interface HeaderCtaButtonProps {
  className?: string;
  onClick?: () => void;
}

function HeaderCtaButton({ className = "", onClick }: HeaderCtaButtonProps) {
  return (
    <Link
      to="/contact"
      onClick={onClick}
      className={`group/cta relative overflow-hidden inline-flex items-center justify-center gap-[8px] rounded-full bg-[#E85D04] text-white font-sans font-semibold text-[12.5px] lg:text-[13px] xl:text-[13.5px] tracking-[0.06em] uppercase leading-none whitespace-nowrap shrink-0 no-underline px-[15px] py-[11px] lg:px-[21px] lg:py-[13px] xl:px-[24px] xl:py-[13.5px] shadow-[0_6px_18px_rgba(232,93,4,0.28)] hover:bg-[#FF7A1A] hover:-translate-y-[2px] hover:shadow-[0_12px_28px_rgba(232,93,4,0.42),0_0_20px_rgba(255,122,26,0.26)] active:scale-[0.97] active:translate-y-0 transition-[background-color,transform,box-shadow] duration-250 ease-out focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FF7A1A] ${className}`}
    >
      {/* Subtle animated highlight sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover/cta:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/22 to-transparent"
      />
      <span className="relative z-10">CONTACT US</span>
      <ArrowRight
        className="relative z-10 w-[15px] h-[15px] transition-transform duration-250 ease-out group-hover/cta:translate-x-[4px]"
        aria-hidden="true"
      />
    </Link>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_SMOOTH }}
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-out ${
        isScrolled || mobileOpen
          ? "bg-[#F6F5F2]/85 backdrop-blur-xl border-b border-[#E7E3DC] shadow-[0_6px_24px_rgba(20,32,43,0.06)]"
          : "bg-[#F6F5F2]/70 backdrop-blur-md border-b border-transparent shadow-none"
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-[20px] sm:px-[24px] md:px-[24px] lg:px-[36px] xl:px-[48px] h-[72px] md:h-[80px] lg:h-[90px] flex items-center justify-between gap-[16px] lg:gap-[24px]">
        {/* 1. LEFT — GeoAxis Official GA Logo & Brand Name */}
        <div className="flex items-center shrink-0">
          <Link
            to="/"
            aria-label="GeoAxis Surveys Home"
            onClick={() => setMobileOpen(false)}
            className="group inline-flex items-center shrink-0 no-underline rounded-[8px] py-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A1A]"
          >
            <GeoAxisLogo variant="header" />
          </Link>
        </div>

        {/* 2. CENTER — Horizontally Aligned Primary Navigation (Tablet & Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex flex-1 items-center justify-center gap-[14px] lg:gap-[26px] xl:gap-[36px] min-w-0"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `group/nav relative inline-flex items-center py-[8px] font-sans text-[13px] lg:text-[14.5px] xl:text-[15px] leading-none whitespace-nowrap shrink-0 no-underline transition-colors duration-250 ease-out rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A1A] ${
                  isActive
                    ? "text-[#14202B] font-semibold"
                    : "text-[#3A4652] font-medium hover:text-[#9A3A08]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 bottom-0 h-[2px] w-full rounded-full bg-[#E85D04] origin-left transition-transform duration-250 ease-out ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover/nav:scale-x-100 group-focus-visible/nav:scale-x-100"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* 3. FAR RIGHT — Premium Animated CONTACT US CTA (Tablet & Desktop) */}
        <div className="hidden md:flex items-center justify-end shrink-0">
          <HeaderCtaButton />
        </div>

        {/* Mobile Hamburger Menu Button (< 768px) */}
        <div className="flex md:hidden items-center shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[14px] border border-[#D9D3C9] bg-white text-[#14202B] hover:border-[#E85D04] hover:bg-[#F4F2EE] active:scale-[0.96] transition-[background-color,border-color,transform] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A]"
          >
            {mobileOpen ? (
              <X className="w-[20px] h-[20px]" aria-hidden="true" />
            ) : (
              <Menu className="w-[20px] h-[20px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Dark Mobile Navigation Drawer (< 768px) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-primary-nav"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_SMOOTH }}
            className="md:hidden bg-[#F6F5F2] backdrop-blur-lg border-t border-[#E7E3DC] px-[20px] py-[20px] shadow-[0_1px_2px_rgba(20,32,43,0.04),0_8px_24px_rgba(20,32,43,0.06)]"
          >
            <ul className="flex flex-col gap-[6px] list-none m-0 p-0">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-[16px] py-[13px] rounded-[14px] font-sans text-[15px] no-underline transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A] ${
                        isActive
                          ? "bg-[#F4F2EE] text-[#14202B] font-semibold border border-[#E85D04]/45 border-l-[3px] border-l-[#E85D04]"
                          : "text-[#3A4652] font-medium hover:bg-[#F4F2EE] hover:text-[#14202B]"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="w-[6px] h-[6px] rounded-full bg-[#E85D04]"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
              <li className="pt-[16px] border-t border-[#E7E3DC] mt-[10px]">
                <HeaderCtaButton
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-[14px] text-[13.5px]"
                />
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
