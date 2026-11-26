import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

type ButtonVariant = "primary" | "navy" | "outline" | "whatsapp" | "ghost-light";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--accent)] text-[var(--bg)] border border-[var(--accent)] hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)] active:translate-y-[1px] shadow-[var(--shadow-sm)]",
  navy:
    "bg-[var(--primary)] text-[var(--bg)] border border-[var(--primary)] hover:bg-[var(--primary-light)] hover:border-[var(--primary-light)] active:translate-y-[1px] shadow-[var(--shadow-sm)]",
  outline:
    "bg-[var(--bg)] text-[var(--primary)] border border-[var(--border)] hover:border-[var(--primary)] hover:bg-[var(--bg-alt)] active:translate-y-[1px]",
  whatsapp:
    "bg-[var(--color-7)] text-[var(--primary)] border border-[var(--color-7)] hover:brightness-95 active:translate-y-[1px] shadow-[var(--shadow-sm)]",
  "ghost-light":
    "bg-transparent text-[var(--bg)] border border-[var(--bg)]/30 hover:bg-[var(--bg)]/10 hover:border-[var(--bg)] active:translate-y-[1px]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-[16px] py-[8px] text-[13px] min-h-[40px]",
  md: "px-[20px] py-[10px] text-[14px] min-h-[44px]",
  lg: "px-[28px] py-[12px] text-[16px] min-h-[48px]",
};

const BASE_BTN =
  "inline-flex items-center justify-center gap-[8px] rounded-[var(--radius-sm)] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-[color,background-color,border-color,transform,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none";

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
  theme?: "light" | "navy";
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  headingId,
}: SectionHeadingProps) {
  const isNavy = theme === "navy";
  const alignClasses = align === "center" ? "text-center mx-auto max-w-[700px]" : "text-left max-w-[680px]";

  return (
    <div className={alignClasses}>
      <p
        className={`text-[13px] font-semibold tracking-normal mb-[8px] ${
          isNavy ? "text-[var(--color-6)]" : "text-[var(--accent-hover)]"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className={`font-editorial text-[32px] md:text-[40px] font-semibold leading-[1.2] tracking-[-0.01em] ${
          isNavy ? "text-[var(--bg)]" : "text-[var(--primary)]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-[14px] text-[16px] leading-[1.6] ${
            isNavy ? "text-[var(--bg-alt)]/85" : "text-[var(--text-muted)]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

interface MotionRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function MotionReveal({ children, delay = 0, className = "" }: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
