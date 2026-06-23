import React from "react";

interface LinkProps {
  href: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  id?: string;
  key?: string | number;
}

export function Link({ href, className, children, onClick, id }: LinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState({}, "", href);
    window.scrollTo({ top: 0 });
    if (onClick) onClick();
  };

  return (
    <a href={href} className={className} onClick={handleClick} id={id}>
      {children}
    </a>
  );
}

export function navigateTo(href: string) {
  window.history.pushState({}, "", href);
  window.scrollTo({ top: 0 });
}
