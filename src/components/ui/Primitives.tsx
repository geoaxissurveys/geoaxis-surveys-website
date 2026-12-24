import React from "react";
import { Link } from "react-router-dom";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

export const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const VIEWPORT_ONCE = { once: true, amount: "some" as const };

type ButtonVariant = "primary" | "navy" | "outline" | "outline-accent" | "whatsapp" | "ghost-light";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-b from-[#FF7A1A] to-[#E85D04] text-white border border-[#FF8A3D]/70 hover:from-[#FF8A3D] hover:to-[#F06A12] hover:-translate-y-[2px] hover:shadow-[0_0_0_1px_rgba(255,138,61,0.45),0_14px_34px_rgba(232,93,4,0.55),0_0_40px_rgba(255,122,26,0.35)] active:translate-y-0 shadow-[0_0_0_1px_rgba(255,138,61,0.3),0_8px_24px_rgba(232,93,4,0.42),0_0_30px_rgba(255,122,26,0.22)]",
  navy:
    "bg-white/[0.08] backdrop-blur-xl text-white border border-white/15 hover:bg-white/[0.14] hover:-translate-y-[2px] hover:shadow-[0_12px_28px_rgba(0,0,0,0.6)] active:translate-y-0 shadow-[0_4px_14px_rgba(0,0,0,0.45)]",
  outline:
    "bg-white/[0.05] backdrop-blur-xl text-[#F5EFE9] border border-white/15 hover:border-white/40 hover:-translate-y-[1px] active:translate-y-0 shadow-[0_1px_2px_rgba(0,0,0,0.16)]",
  "outline-accent":
    "bg-white/[0.05] backdrop-blur-xl text-[#F5EFE9] border border-[#E85D04]/60 hover:bg-[#E85D04] hover:text-white hover:border-[#E85D04] hover:-translate-y-[2px] hover:shadow-[0_10px_26px_rgba(232,93,4,0.24)] active:translate-y-0",
  whatsapp:
    "bg-[#25D366] text-[#0B2A17] border border-[#25D366] hover:brightness-105 hover:-translate-y-[2px] hover:shadow-[0_10px_26px_rgba(37,211,102,0.26)] active:translate-y-0 shadow-[0_4px_14px_rgba(37,211,102,0.18)]",
  "ghost-light":
    "bg-white/[0.06] backdrop-blur-[6px] text-[#F5EFE9] border border-white/15 hover:bg-white/[0.10] hover:border-white/40 hover:-translate-y-[2px] active:translate-y-0",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-[16px] py-[8px] text-[13px] min-h-[40px]",
  md: "px-[22px] py-[11px] text-[14px] min-h-[44px]",
  lg: "px-[28px] py-[13px] text-[15px] min-h-[48px]",
};

const BASE_BTN =
  "group inline-flex items-center justify-center gap-[8px] rounded-full font-semibold whitespace-nowrap shrink-0 cursor-pointer no-underline transition-[color,background-color,border-color,transform,box-shadow,filter] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none";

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
      <p className={`inline-flex items-center gap-[8px] text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FF8A3D] mb-[12px] mt-0 ${align === "center" ? "justify-center" : ""}`}>
        <span aria-hidden="true" className="w-[6px] h-[6px] rounded-full bg-[#E85D04] shadow-[0_0_10px_rgba(255,122,26,0.9)]" />
        {eyebrow}
      </p>
      <h2 id={headingId} className="type-section-title text-[#F5EFE9] m-0">
        {title}
      </h2>
      {description && (
        <p className="mt-[14px] mb-0 type-lead text-[#C9BEB4]">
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
  y = 28,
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
      transition={{ duration: 0.75, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Portfolio motion helpers ---------- */

export const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const staggerChild = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_SMOOTH } },
};

/** Grid wrapper whose direct <motion.*> children (using `staggerChild`) enter one after another. */
export function StaggerGroup({
  children,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul";
}) {
  const reduce = useReducedMotion();
  const Comp = as === "ul" ? motion.ul : motion.div;
  return (
    <Comp
      className={className}
      variants={staggerParent}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </Comp>
  );
}

/** Large headline revealed word by word through a mask. */
export function RevealWords({
  text,
  className = "",
  delay = 0,
  inView = false,
  accentWords = [],
}: {
  text: string;
  className?: string;
  delay?: number;
  inView?: boolean;
  accentWords?: string[];
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => {
        const anim = { y: "0%", opacity: 1 };
        return (
          <span key={`${w}-${i}`} aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className={`inline-block ${accentWords.includes(w) ? "text-[#E85D04]" : ""}`}
              initial={reduce ? false : { y: "105%", opacity: 0 }}
              {...(inView
                ? { whileInView: anim, viewport: { once: true, amount: 0.6 } }
                : { animate: anim })}
              transition={{ duration: 0.8, delay: delay + i * 0.06, ease: EASE_SMOOTH }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </span>
  );
}

/** Number that counts up when scrolled into view. */
export function CountUp({ to, suffix = "", duration = 1.4 }: { to: number; suffix?: string; duration?: number }) {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = React.useState(reduce ? to : 0);

  React.useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setVal(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: EASE_SMOOTH,
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

/** Image that drifts slightly slower than the page (subtle parallax). */
export function ParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  strength = 60,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  strength?: number;
  eager?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-strength / 2, strength / 2]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={
          reduce
            ? { top: 0, bottom: 0 }
            : { y, top: -strength / 2 - 4, bottom: -strength / 2 - 4, height: `calc(100% + ${strength + 8}px)` }
        }
        className={`absolute left-0 right-0 w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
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

/** Inner-page hero: light canvas, word-by-word title, and a large rounded photo card with parallax. */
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
    <section data-hero="" className="relative overflow-x-clip bg-transparent pt-[40px] pb-[56px] sm:pt-[56px] sm:pb-[72px] lg:pt-[72px] lg:pb-[88px]">
      <div aria-hidden="true" className="pointer-events-none absolute -top-[200px] right-[-10%] w-[760px] h-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(232,93,4,0.28),transparent)] blur-[20px]" />
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-[20px] sm:px-[28px] md:px-[32px] lg:px-[40px] xl:px-[48px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[32px] lg:gap-[48px] items-end">
          <div className="lg:col-span-7 flex flex-col gap-[16px] min-w-0">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_SMOOTH }}
              className="inline-flex w-fit items-center gap-[8px] rounded-full bg-white/[0.05] backdrop-blur-xl border border-white/[0.11] px-[12px] py-[6px] text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#C9BEB4] m-0 shadow-[0_1px_2px_rgba(0,0,0,0.13)]"
            >
              <span aria-hidden="true" className="w-[6px] h-[6px] rounded-full bg-[#E85D04]" />
              {eyebrow}
            </motion.p>

            <h1 className="type-page-title text-[#F5EFE9] m-0">
              <RevealWords text={title} delay={0.08} />
            </h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: EASE_SMOOTH }}
              className="type-lead text-[#C9BEB4] max-w-[640px] m-0"
            >
              {description}
            </motion.p>

            {children && (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45, ease: EASE_SMOOTH }}
              >
                {children}
              </motion.div>
            )}
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE_SMOOTH }}
            className="lg:col-span-5 min-w-0"
          >
            <ParallaxImage
              src={backgroundImage}
              alt={backgroundAlt}
              eager
              strength={50}
              className="hk-card !rounded-[28px] aspect-[16/10] lg:aspect-[4/3] w-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
