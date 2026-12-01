import React from "react";
import { cn } from "@/lib/utils";

interface SemarEmblemProps {
  className?: string;
  size?: number;
  variant?: "gold" | "light" | "forest";
}

/**
 * Logo Resmi Karang Taruna SEMAR — Gunungan Wayang Kulit Jawa
 * dalam bingkai lingkaran segel emas bertatah ukir tradisional dan gapura Joglo.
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
  const bgFill = variant === "forest" ? "#183B30" : "#102A22";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-label="Logo Gunungan Wayang Karang Taruna SEMAR"
      role="img"
    >
      {/* Outer Protective Seal */}
      <circle
        cx="44"
        cy="44"
        r="41"
        fill={bgFill}
        stroke={strokeColor}
        strokeWidth="1.8"
      />
      <circle
        cx="44"
        cy="44"
        r="36.5"
        stroke={strokeColor}
        strokeOpacity="0.42"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />

      {/* Cardinal Heritage Dots */}
      <circle cx="44" cy="7.5" r="1.3" fill={strokeColor} />
      <circle cx="44" cy="80.5" r="1.3" fill={strokeColor} />
      <circle cx="7.5" cy="44" r="1.3" fill={strokeColor} />
      <circle cx="80.5" cy="44" r="1.3" fill={strokeColor} />

      {/* Flanking Ghosted Gunungan Wings (Subtle Triple Silhouette) */}
      <path
        d="M27 32 C22 40, 17 49, 20 58 C22 63, 26 65, 31 65"
        stroke={strokeColor}
        strokeOpacity="0.4"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M61 32 C66 40, 71 49, 68 58 C66 63, 62 65, 57 65"
        stroke={strokeColor}
        strokeOpacity="0.4"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Central Gunungan (Kayon) Silhouette */}
      <path
        d="M44 13
           C48.5 21, 54 29, 58.5 37
           C62.5 44.5, 65.5 51.5, 63.5 58
           C62 62.5, 58.5 65.5, 54 67.5
           L34 67.5
           C29.5 65.5, 26 62.5, 24.5 58
           C22.5 51.5, 25.5 44.5, 29.5 37
           C34 29, 39.5 21, 44 13 Z"
        fill="#0D221B"
        stroke={strokeColor}
        strokeWidth="2"
      />

      {/* Central Kalpataru Trunk & Medallion */}
      <line
        x1="44"
        y1="26"
        x2="44"
        y2="52"
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle
        cx="44"
        cy="28"
        r="2.4"
        fill={bgFill}
        stroke={strokeColor}
        strokeWidth="1.3"
      />

      {/* Symmetrical Ukel Scrollwork */}
      <path
        d="M44 33 C39 30.5, 35.5 33.5, 37.5 36.5 C39 38.5, 41.5 37, 40.5 35.2
           M44 33 C49 30.5, 52.5 33.5, 50.5 36.5 C49 38.5, 46.5 37, 47.5 35.2"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M44 41 C36.5 38, 30.5 42.5, 33 47 C34.8 50, 39 48.5, 38 46
           M44 41 C51.5 38, 57.5 42.5, 55 47 C53.2 50, 49 48.5, 50 46"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Joglo Roof & Lattice Base */}
      <path
        d="M32 56.5 L44 48.5 L56 56.5 Z"
        fill={bgFill}
        stroke={strokeColor}
        strokeWidth="1.4"
      />
      <rect
        x="34"
        y="56.5"
        width="20"
        height="8"
        fill={bgFill}
        stroke={strokeColor}
        strokeWidth="1.3"
      />
      <path
        d="M39 56.5 L42 60.5 L39 64.5 M44 56.5 L47 60.5 L44 64.5 M49 56.5 L52 60.5 L49 64.5"
        stroke={strokeColor}
        strokeOpacity="0.85"
        strokeWidth="1"
      />

      {/* Pedestal & Gapit Handle */}
      <line
        x1="31"
        y1="67.5"
        x2="57"
        y2="67.5"
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect x="42.5" y="67.5" width="3" height="7" rx="1.5" fill={strokeColor} />
    </svg>
  );
}

export { SemarEmblem as GununganLogo };
