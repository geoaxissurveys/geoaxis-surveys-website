import React from "react";
import { ArrowRight, Compass } from "lucide-react";
import { ButtonLink } from "../components/ui/Primitives";

/** Dark-glass 404 for any unknown route. */
export default function NotFoundPage() {
  return (
    <section
      data-hero=""
      aria-labelledby="not-found-heading"
      className="relative overflow-hidden min-h-[70vh] flex items-center py-[72px] sm:py-[96px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 survey-grid-bg opacity-50 [mask-image:radial-gradient(ellipse_at_50%_40%,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-160px] left-1/2 -translate-x-1/2 w-[900px] max-w-[160vw] h-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(232,93,4,0.30),rgba(232,93,4,0.08)_55%,transparent)]"
      />
      <div className="relative w-full max-w-[760px] mx-auto px-[20px] sm:px-[28px]">
        <div className="hk-glass-accent rounded-[28px] p-[28px] sm:p-[44px] text-center flex flex-col items-center gap-[16px]">
          <div className="w-[52px] h-[52px] rounded-[16px] bg-white/[0.06] border border-white/[0.12] flex items-center justify-center text-[#FF8A3D]">
            <Compass className="w-[24px] h-[24px]" aria-hidden="true" />
          </div>
          <p className="m-0 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FF8A3D]">Error 404</p>
          <h1 id="not-found-heading" className="type-page-title text-[#F5EFE9] m-0">
            This point isn&rsquo;t on our survey map
          </h1>
          <p className="type-lead text-[#C9BEB4] m-0 max-w-[520px]">
            The page you were looking for has moved or never existed. Head back home or tell us about your site.
          </p>
          <div className="mt-[8px] flex flex-wrap items-center justify-center gap-[12px]">
            <ButtonLink to="/" variant="primary" size="md">
              Back to Home
              <ArrowRight className="w-[16px] h-[16px]" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline" size="md">
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
