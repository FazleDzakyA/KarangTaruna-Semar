import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "space-y-4",
        isCenter ? "text-center mx-auto max-w-2xl" : "max-w-2xl",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]",
          isDark ? "text-gold" : "text-forest",
          isCenter && "justify-center"
        )}
      >
        <span className="h-px w-6 bg-gold" aria-hidden="true" />
        <span>{eyebrow}</span>
        {isCenter && <span className="h-px w-6 bg-gold" aria-hidden="true" />}
      </div>

      <h2
        className={cn(
          "font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.18] tracking-tight",
          isDark ? "text-warm-white" : "text-forest"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "text-base sm:text-lg leading-relaxed",
            isDark ? "text-parchment/80" : "text-charcoal/80"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
