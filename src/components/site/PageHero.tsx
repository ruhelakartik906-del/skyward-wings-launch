import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  breadcrumb?: string;
  children?: ReactNode;
}) {
  return (
    <section className="surface-navy grid-lines relative overflow-hidden px-4 pt-32 pb-16 sm:px-6 lg:pt-40 lg:pb-24">
      <div className="bg-sky/20 pointer-events-none absolute top-0 -right-32 h-96 w-96 rounded-full blur-3xl" />
      <div className="bg-primary/25 pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        {breadcrumb ? (
          <nav
            aria-label="Breadcrumb"
            className="text-navy-foreground/60 mb-6 flex items-center gap-1 text-xs font-medium"
          >
            <Link to="/" className="hover:text-sky transition-colors">
              Home
            </Link>
            <ChevronRight className="size-3" />
            <span className="text-navy-foreground/90">{breadcrumb}</span>
          </nav>
        ) : null}
        {eyebrow ? (
          <p className="text-sky mb-4 text-xs font-bold tracking-[0.22em] uppercase">{eyebrow}</p>
        ) : null}
        <h1 className="max-w-4xl text-4xl font-extrabold text-balance sm:text-5xl lg:text-6xl lg:leading-[1.05]">
          {title}
        </h1>
        {subtitle ? (
          <p className="text-navy-foreground/70 mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">
            {subtitle}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
