import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ButtonLink, EASE_SMOOTH } from "./ui/Primitives";
import GeoAxisLogo from "./GeoAxisLogo";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const isHomePage = location.pathname === "/";
  const isTransparent = isHomePage && !isScrolled && !mobileOpen;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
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
      initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE_SMOOTH }}
      className={`${
        isHomePage ? "fixed top-0 inset-x-0" : "sticky top-0"
      } z-40 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
        isTransparent
          ? "bg-transparent border-b border-white/10"
          : "bg-[#061522]/94 backdrop-blur-md border-b border-white/12 shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
      }`}
    >
      <div className="w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[28px] lg:px-[40px] xl:px-[48px] h-[72px] md:h-[78px] lg:h-[84px] flex items-center justify-between gap-[16px] lg:gap-[28px]">
        {/* Left: GeoAxis Surveys Official GA Logo */}
        <Link
          to="/"
          aria-label="GeoAxis Surveys Home"
          className="group inline-flex items-center shrink-0 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A1A] rounded-[8px] py-[4px]"
        >
          <GeoAxisLogo variant="header" />
        </Link>

        {/* Right: Horizontal Desktop & Tablet Navigation Links + Primary Orange CTA */}
        <div className="hidden md:flex items-center gap-[16px] lg:gap-[28px] xl:gap-[36px] shrink-0">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-[16px] lg:gap-[28px] xl:gap-[34px]"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `relative text-[13px] lg:text-[14px] xl:text-[15px] font-medium whitespace-nowrap shrink-0 py-[6px] border-b-2 no-underline transition-[color,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A1A] ${
                    isActive
                      ? "text-white border-[#E85D04] font-semibold"
                      : "text-[#C4D0DC] border-transparent hover:text-white hover:border-white/35"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <ButtonLink
            to="/contact"
            variant="primary"
            size="sm"
            className="md:px-[14px] lg:px-[20px] md:text-[12px] lg:text-[13px] lg:min-h-[42px] tracking-[0.06em]"
          >
            CONTACT US
          </ButtonLink>
        </div>

        {/* Mobile Hamburger Toggle (< 768px only) */}
        <div className="flex md:hidden items-center gap-[12px] shrink-0">
          <div className="hidden sm:block">
            <ButtonLink to="/contact" variant="primary" size="sm" className="tracking-[0.06em]">
              CONTACT US
            </ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[8px] border border-white/20 bg-[#0D2235]/85 text-white hover:border-[#E85D04] hover:bg-[#102B42] transition-colors duration-200 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-[20px] h-[20px]" aria-hidden="true" />
            ) : (
              <Menu className="w-[20px] h-[20px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Dark Mobile Navigation Drawer (< 768px only) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-primary-nav"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_SMOOTH }}
            className="md:hidden bg-[#0A1B2A]/98 backdrop-blur-lg border-t border-white/12 px-[20px] py-[20px] shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
          >
            <ul className="flex flex-col gap-[6px] list-none m-0 p-0">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      `block px-[14px] py-[12px] rounded-[8px] text-[15px] font-medium no-underline transition-colors duration-200 ${
                        isActive
                          ? "bg-[#102B42] text-white font-semibold border border-[#E85D04]/45"
                          : "text-[#C4D0DC] hover:bg-[#0D2235] hover:text-white"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-[14px] border-t border-white/12 mt-[8px]">
                <ButtonLink to="/contact" variant="primary" size="md" className="w-full tracking-[0.06em]">
                  CONTACT US
                </ButtonLink>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
