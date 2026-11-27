import React from "react";
import { cn } from "@/lib/utils";

interface SemarEmblemProps {
  className?: string;
  size?: number;
  variant?: "gold" | "light" | "forest";
}

/**
 * Lambang Semar — Terinspirasi oleh siluet tokoh pewayangan Semar Badranaya
 * dengan kuncung khas, bingkai ukir tradisional, dan lingkaran kesederhanaan.
 */
export function SemarEmblem({
  className,
  size = 44,
  variant = "gold",
}: SemarEmblemProps) {
  const strokeColor =
    variant === "gold"
      ? "#C5A46D"
      : variant === "light"
      ? "#FFFCF5"
      : "#183B30";
  const accentColor = variant === "forest" ? "#C5A46D" : "#F3EBDD";
  const bgFill = variant === "forest" ? "#183B30" : "#102A22";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-label="Lambang Karang Taruna SEMAR"
      role="img"
    >
      {/* Outer Protective Ring */}
      <circle
        cx="40"
        cy="40"
        r="37"
        fill={bgFill}
        stroke={strokeColor}
        strokeWidth="1.6"
      />
      <circle
        cx="40"
        cy="40"
        r="32.5"
        stroke={strokeColor}
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />

      {/* Cardinal Heritage Dots */}
      <circle cx="40" cy="7.5" r="1.4" fill={strokeColor} />
      <circle cx="40" cy="72.5" r="1.4" fill={strokeColor} />
      <circle cx="7.5" cy="40" r="1.4" fill={strokeColor} />
      <circle cx="72.5" cy="40" r="1.4" fill={strokeColor} />

      {/* Kuncung Semar (Iconic Curved Topknot) */}
      <path
        d="M39 14C34.5 14 31.5 17.5 33 21.5C34.2 24.5 38.5 23.5 39.5 20.5C40.5 17.5 43.5 17 45 19"
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="38.5" cy="14" r="2" fill={strokeColor} />

      {/* Semar Head & Serene Wayang Profile */}
      <path
        d="M40 22C31 22 25.5 27.5 25.5 35C25.5 41.5 29.8 46.2 35.5 47.6C37 48 38.5 48.2 40 48.2C47.8 48.2 54.5 42.6 54.5 35C54.5 27.5 49 22 40 22Z"
        fill={bgFill}
        stroke={strokeColor}
        strokeWidth="1.8"
      />

      {/* Serene Wayang Brow & Eye Motif */}
      <path
        d="M32 33.5C33.8 31.8 36.2 31.8 38 33.5"
        stroke={accentColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M42 33.5C43.8 31.8 46.2 31.8 48 33.5"
        stroke={accentColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Gentle Smile Line */}
      <path
        d="M35.5 40.5C38 42.5 42 42.5 44.5 40.5"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Ear Ornament (Sumping) */}
      <path
        d="M25.5 33.5C23 33.5 22 36 23.5 38.2"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M54.5 33.5C57 33.5 58 36 56.5 38.2"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Semar Robe & Shoulders (Pengayoman) */}
      <path
        d="M21 61C22.5 52.5 30 48.2 40 48.2C50 48.2 57.5 52.5 59 61"
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M28.5 53.5L40 60.5L51.5 53.5"
        stroke={strokeColor}
        strokeOpacity="0.7"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Kawung Chest Seal */}
      <circle cx="40" cy="64" r="2.2" fill={strokeColor} />
    </svg>
  );
}
