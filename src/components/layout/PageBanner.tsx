import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageBannerProps) {
  return (
    <section className="relative bg-gradient-to-br from-deep-forest via-forest to-deep-forest text-warm-white pt-32 pb-16 sm:pt-36 sm:pb-20 border-b border-gold/30 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-batik-kawung opacity-30"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-5">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-parchment/75">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-gold/70" />}
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-gold transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gold font-medium">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            {eyebrow}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight text-warm-white">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-parchment/80 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
