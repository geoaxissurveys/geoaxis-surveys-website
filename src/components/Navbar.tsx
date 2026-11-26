import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { BRAND_INFO } from "../data/siteData";
import { ButtonLink } from "./ui/Primitives";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Equipment", to: "/equipment" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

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
    <header className="sticky top-0 z-40 bg-[var(--bg)] border-b border-[var(--border)]">
      <div className="max-w-[1200px] mx-auto px-[20px] lg:px-[32px] h-[64px] md:h-[72px] flex items-center justify-between gap-[32px]">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          to="/"
          className="font-editorial text-[20px] md:text-[22px] font-bold text-[var(--primary)] tracking-[-0.01em] whitespace-nowrap shrink-0 hover:text-[var(--primary-light)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] rounded-[var(--radius-sm)]"
        >
          {BRAND_INFO.name}
        </Link>

        {/* Zone 2: Five concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-[28px]"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `text-[14px] font-medium whitespace-nowrap shrink-0 py-[6px] border-b-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? "text-[var(--primary)] border-[var(--accent)] font-semibold"
                    : "text-[var(--text-muted)] border-transparent hover:text-[var(--primary)] hover:border-[var(--border)]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop, menu toggle on mobile */}
        <div className="flex items-center shrink-0">
          <div className="hidden md:block">
            <ButtonLink to="/contact" variant="primary" size="sm">
              Request Quote
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-[var(--radius-sm)] text-[var(--primary)] border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--bg-alt)] transition-colors duration-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-[20px] h-[20px]" aria-hidden="true" /> : <Menu className="w-[20px] h-[20px]" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile navigation"
          className="md:hidden bg-[var(--bg)] border-t border-[var(--border)] px-[20px] py-[20px] shadow-[var(--shadow-lg)]"
        >
          <ul className="flex flex-col gap-[8px] list-none m-0 p-0">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `block px-[14px] py-[12px] rounded-[var(--radius-sm)] text-[16px] font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-[var(--bg-alt)] text-[var(--primary)] font-semibold"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-alt)] hover:text-[var(--primary)]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-[10px] border-t border-[var(--border)] mt-[6px]">
              <ButtonLink to="/contact" variant="primary" size="md" className="w-full">
                Request Quote
              </ButtonLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
