import React from "react";
import { cn } from "@/lib/utils";

interface BatikDividerProps {
  className?: string;
  variant?: "gold" | "forest";
}

/**
 * Pemisah section terinspirasi arsitektur Joglo & motif belah ketupat Kawung Jawa.
 */
export function BatikDivider({ className, variant = "gold" }: BatikDividerProps) {
  const lineClass = variant === "gold" ? "bg-gold/35" : "bg-forest/20";
  const stroke = variant === "gold" ? "#C5A46D" : "#183B30";

  return (
    <div
      className={cn("flex items-center justify-center gap-4 w-full py-2", className)}
      aria-hidden="true"
    >
      <div className={cn("h-px flex-1 max-w-[180px]", lineClass)} />
      <svg
        width="52"
        height="20"
        viewBox="0 0 52 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M26 2L33 10L26 18L19 10L26 2Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill={stroke}
          fillOpacity="0.14"
        />
        <circle cx="26" cy="10" r="2.2" fill={stroke} />
        <path
          d="M6 10H15M37 10H46"
          stroke={stroke}
          strokeOpacity="0.65"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <circle cx="4" cy="10" r="1.5" fill={stroke} fillOpacity="0.7" />
        <circle cx="48" cy="10" r="1.5" fill={stroke} fillOpacity="0.7" />
      </svg>
      <div className={cn("h-px flex-1 max-w-[180px]", lineClass)} />
    </div>
  );
}
