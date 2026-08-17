import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import Logo, { GASymbol, Wordmark } from "./Logo";
import { Link } from "./Link";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Gallery", href: "/gallery" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#111111]/80 backdrop-blur-md border-b border-white/10 py-4 shadow-xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo block */}
        <Link href="/" className="flex items-center gap-3 group shrink-0" aria-label="GeoAxis Surveys Home">
          <GASymbol className={`transition-all duration-500 ${
            isScrolled ? "h-14 sm:h-16" : "h-20 sm:h-24"
          }`} />
          <Wordmark className={`transition-all duration-500 text-white ${
            isScrolled ? "h-14 sm:h-16" : "h-20 sm:h-24"
          }`} />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="relative text-xs tracking-widest text-[#E5E7EB] hover:text-white transition-colors duration-205 uppercase font-sans font-semibold group"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 w-0 h-[2px] bg-[#E53935] transition-all duration-350 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Action Button & Contact info */}
        <div className="hidden lg:flex items-center gap-6">
          <a
            href="tel:+918105025743"
            className="flex items-center gap-2 text-xs font-sans font-bold tracking-wider text-[#E5E7EB] hover:text-white transition-colors uppercase"
          >
            <Phone className="w-3.5 h-3.5 text-[#E53935]" />
            Call Now
          </a>
          <a
            href="https://wa.me/918105025743"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-sans font-bold tracking-wider text-emerald-400 hover:text-emerald-300 transition-colors uppercase"
          >
            <span className="text-sm">💬</span>
            WhatsApp Us
          </a>
          <Link
            href="/contact"
            className="px-6 py-2.5 text-xs font-sans tracking-widest text-white uppercase bg-[#E53935] hover:bg-[#c62828] hover:shadow-lg hover:shadow-[#E53935]/20 transition-all rounded font-bold shadow-md cursor-pointer"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-md text-white hover:text-[#E53935] hover:bg-white/5 transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile nav drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#111111]/95 backdrop-blur-2xl border-b border-white/10 py-6 px-6 flex flex-col gap-5 animate-in fade-in slide-in-from-top-5 duration-300 shadow-2xl">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-semibold tracking-wider text-[#E5E7EB] hover:text-[#E53935] uppercase font-sans py-2.5 border-b border-white/5 transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-3 pt-2">
            <a
              href="tel:+918105025743"
              className="flex items-center gap-3 text-sm font-sans font-bold tracking-wider text-[#E5E7EB] uppercase"
            >
              <Phone className="w-4 h-4 text-[#E53935]" />
              Call Now
            </a>
            <a
              href="https://wa.me/918105025743"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm font-sans font-bold tracking-wider text-emerald-400 uppercase"
            >
              <span className="text-base">💬</span>
              WhatsApp Us
            </a>
            <a
              href="mailto:surveysgeoaxis@gmail.com"
              className="flex items-center gap-3 text-sm font-sans font-medium text-[#E5E7EB]"
            >
              <Mail className="w-4 h-4 text-[#E53935]" />
              surveysgeoaxis@gmail.com
            </a>
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center py-3.5 text-xs font-sans tracking-widest text-white bg-[#E53935] hover:bg-[#c62828] transition-colors uppercase font-bold rounded mt-2 shadow-lg"
            >
              Request Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
