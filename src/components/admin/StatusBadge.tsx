import React from "react";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  label: string;
  tone?: "forest" | "gold" | "sage" | "muted" | "danger";
}

export function StatusBadge({ label, tone = "forest" }: StatusBadgeProps) {
  const styles = {
    forest: "bg-forest text-gold border-forest",
    gold: "bg-gold/20 text-deep-forest border-gold/50",
    sage: "bg-sage/25 text-deep-forest border-sage",
    muted: "bg-parchment text-charcoal/75 border-gold/30",
    danger: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border",
        styles[tone]
      )}
    >
      {label}
    </span>
  );
}
