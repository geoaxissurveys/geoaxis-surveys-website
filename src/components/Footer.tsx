import { Compass, ShieldCheck, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import Logo from "./Logo";
import { Link } from "./Link";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#111111] border-t border-white/10 py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-zinc-300">
        <div className="grid md:grid-cols-12 gap-10 items-start pb-12 border-b border-white/5">
          
          {/* Logo brand module */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3" aria-label="GeoAxis Surveys Home">
              <Logo className="h-10 sm:h-12 text-white" />
            </Link>
            
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed mt-2 font-normal">
              High-accuracy engineering and land surveying services. Providing sub-millimeter level solutions across residential layouts, industrial coordinates, and topographic matrices in Karnataka.
            </p>

            <span className="font-sans text-[11px] text-[#E53935] tracking-widest uppercase font-bold mt-2">
              "Precision in Every Point."
            </span>
          </div>

          {/* Quick links block */}
          <div className="md:col-span-3">
            <h4 className="font-sans text-white text-xs font-bold tracking-widest uppercase mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5 font-sans text-xs text-zinc-405 font-medium">
              <li>
                <Link href="/" className="hover:text-[#E53935] transition-colors">
                  &middot; Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#E53935] transition-colors">
                  &middot; About GeoAxis
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#E53935] transition-colors">
                  &middot; Our Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#E53935] transition-colors">
                  &middot; Landmark Projects
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#E53935] transition-colors">
                  &middot; Operations Gallery
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#E53935] transition-colors">
                  &middot; Guidelines FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#E53935] transition-colors">
                  &middot; Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details & coverage */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="font-sans text-white text-xs font-bold tracking-widest uppercase">
              Contact Details
            </h4>
            <div className="text-xs text-zinc-400 font-sans flex flex-col gap-2 font-normal">
              <p>Email: surveysgeoaxis@gmail.com</p>
              <p>Phone: +91 8105025743</p>
              <p>Office: Hebbal, Bengaluru, Karnataka</p>
            </div>

            {/* Social media icons */}
            <div className="flex items-center gap-3 mt-2">
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#E53935] hover:bg-[#E53935]/10 transition-all" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#E53935] hover:bg-[#E53935]/10 transition-all" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#E53935] hover:bg-[#E53935]/10 transition-all" aria-label="Linkedin">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#E53935] hover:bg-[#E53935]/10 transition-all" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Footer bottom meta with license and specifications assurance */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-10 gap-4 text-center sm:text-left">
          <div className="flex flex-col gap-1">
            <p className="text-xs text-zinc-500 font-sans flex items-center justify-center sm:justify-start gap-1">
              &copy; {currentYear} GeoAxis Surveys. All Rights Reserved.
            </p>
            <p className="text-[10px] text-zinc-600 font-sans mt-0.5">
              Engineered and maintained for premier surveying calibrations under ISO standards.
            </p>
          </div>

          <div className="flex items-center gap-2 border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 rounded-full font-sans text-[10px] font-bold text-emerald-400">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>CERTIFIED TO LEICA INSTRUMENT SPECS</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
