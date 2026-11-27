import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

export const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const VIEWPORT_ONCE = { once: true, amount: "some" as const };

type ButtonVariant = "primary" | "navy" | "outline" | "outline-accent" | "whatsapp" | "ghost-light";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#E85D04] text-white border border-[#E85D04] hover:bg-[#FF7A1A] hover:border-[#FF7A1A] hover:-translate-y-[2px] hover:shadow-[0_10px_28px_rgba(232,93,4,0.32)] active:translate-y-0 shadow-[0_4px_16px_rgba(0,0,0,0.28)]",
  navy:
    "bg-[#102B42] text-white border border-white/15 hover:bg-[#153754] hover:border-[#E85D04]/65 hover:-translate-y-[2px] hover:shadow-[0_12px_28px_rgba(0,0,0,0.4)] active:translate-y-0 shadow-[0_4px_16px_rgba(0,0,0,0.28)]",
  outline:
    "bg-[#0D2235]/80 text-white border border-white/18 hover:border-[#E85D04] hover:bg-[#102B42] hover:-translate-y-[1px] active:translate-y-0",
  "outline-accent":
    "bg-[#0D2235]/70 text-white border border-[#E85D04] hover:bg-[#E85D04] hover:border-[#FF7A1A] hover:-translate-y-[2px] hover:shadow-[0_10px_26px_rgba(232,93,4,0.28)] active:translate-y-0",
  whatsapp:
    "bg-[#25D366] text-[#061522] border border-[#25D366] hover:brightness-105 hover:-translate-y-[2px] hover:shadow-[0_10px_26px_rgba(37,211,102,0.26)] active:translate-y-0 shadow-[0_4px_16px_rgba(0,0,0,0.28)]",
  "ghost-light":
    "bg-white/6 backdrop-blur-[4px] text-white border border-white/40 hover:bg-white/14 hover:border-white hover:-translate-y-[2px] active:translate-y-0",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-[16px] py-[8px] text-[13px] min-h-[40px]",
  md: "px-[22px] py-[11px] text-[14px] min-h-[44px]",
  lg: "px-[28px] py-[13px] text-[15px] min-h-[48px]",
};

const BASE_BTN =
  "group inline-flex items-center justify-center gap-[8px] rounded-[8px] font-semibold whitespace-nowrap shrink-0 cursor-pointer no-underline transition-[color,background-color,border-color,transform,box-shadow,filter] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${BASE_BTN} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  to?: string;
  href?: string;
  external?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

export function ButtonLink({
  to,
  href,
  external = false,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = `${BASE_BTN} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "navy" | "dark";
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  headingId,
}: SectionHeadingProps) {
  const alignClasses =
    align === "center" ? "text-center mx-auto max-w-[720px]" : "text-left max-w-[700px]";

  return (
    <div className={alignClasses}>
      <p className="text-[12px] sm:text-[13px] font-bold tracking-[0.16em] uppercase text-[#E85D04] mb-[10px] mt-0">
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="font-editorial text-[30px] sm:text-[36px] md:text-[42px] font-bold text-white leading-[1.18] tracking-[-0.01em] m-0"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-[14px] mb-0 text-[15px] sm:text-[16px] text-[#C4D0DC] leading-[1.7] tracking-[0.005em]">
          {description}
        </p>
      )}
    </div>
  );
}

interface MotionRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function MotionReveal({
  children,
  delay = 0,
  y = 18,
  className = "",
}: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.52, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface CinematicPageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  backgroundImage: string;
  backgroundAlt?: string;
  children?: React.ReactNode;
}

export function CinematicPageHero({
  eyebrow,
  title,
  description,
  backgroundImage,
  backgroundAlt = "",
  children,
}: CinematicPageHeroProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section className="relative overflow-hidden bg-[#061522] border-b border-white/12 pt-[56px] pb-[64px] sm:pt-[72px] sm:pb-[84px] lg:pt-[84px] lg:pb-[96px]">
      {/* Cinematic Photographic Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1.08 }}
          transition={{
            opacity: { duration: 0.85, ease: EASE_SMOOTH },
            scale: { duration: 20, ease: "easeOut" },
          }}
          className="w-full h-full will-change-transform"
        >
          <img
            src={backgroundImage}
            alt={backgroundAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-40"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#061522]/96 via-[#061522]/82 to-[#0A1B2A]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061522]/60 via-transparent to-[#061522]" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
        <div className="max-w-[860px] flex flex-col gap-[14px]">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EASE_SMOOTH }}
            className="text-[12px] sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#E85D04] m-0"
          >
            {eyebrow}
          </motion.p>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.08, ease: EASE_SMOOTH }}
            className="font-editorial text-[34px] sm:text-[44px] lg:text-[54px] xl:text-[58px] font-bold text-white leading-[1.12] tracking-[-0.012em] m-0"
          >
            {title}
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.18, ease: EASE_SMOOTH }}
            className="text-[15px] sm:text-[17px] lg:text-[18px] text-[#C4D0DC] leading-[1.7] max-w-[700px] m-0"
          >
            {description}
          </motion.p>
        </div>

        {children && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE_SMOOTH }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
