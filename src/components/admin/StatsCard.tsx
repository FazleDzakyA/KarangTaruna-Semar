import React from "react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon: React.ReactNode;
  accent?: "forest" | "gold";
}

export function StatsCard({
  label,
  value,
  hint,
  icon,
  accent = "forest",
}: StatsCardProps) {
  return (
    <div className="rounded-2xl bg-warm-white border border-gold/30 p-5 sm:p-6 shadow-sm flex items-start justify-between gap-4">
      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/65">
          {label}
        </p>
        <p className="font-serif text-3xl font-bold text-forest">{value}</p>
        {hint && <p className="text-xs text-charcoal/70">{hint}</p>}
      </div>
      <div
        className={cn(
          "h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border",
          accent === "forest"
            ? "bg-forest text-gold border-gold/30"
            : "bg-gold/20 text-deep-forest border-gold/40"
        )}
      >
        {icon}
      </div>
    </div>
  );
}
