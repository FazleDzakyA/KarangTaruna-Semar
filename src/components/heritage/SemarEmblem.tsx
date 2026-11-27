import React from "react";
import { cn } from "@/lib/utils";

interface SemarEmblemProps {
  className?: string;
  size?: number;
  variant?: "gold" | "light" | "forest";
}

/**
 * Lambang Semar — Terinspirasi langsung dari tokoh wayang kulit Kyai Lurah Semar:
 * berwajah putih teduh dengan kuncung khas, tubuh keemasan, jari menunjuk penuh hikmat,
 * serta kain poleng/kawung hitam-putih simbol keseimbangan hidup.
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
      aria-label="Lambang Karang Taruna SEMAR"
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
        strokeOpacity="0.45"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />

      {/* Cardinal Heritage Dots */}
      <circle cx="44" cy="7.5" r="1.4" fill={strokeColor} />
      <circle cx="44" cy="80.5" r="1.4" fill={strokeColor} />
      <circle cx="7.5" cy="44" r="1.4" fill={strokeColor} />
      <circle cx="80.5" cy="44" r="1.4" fill={strokeColor} />

      {/* Wayang Semar Side-Profile Silhouette */}
      {/* Hair & Kuncung (Topknot) */}
      <path
        d="M36 16.5C33.5 14 29 14.5 29.5 18C30 20.5 33.5 20.5 36.5 19.5C42 18.5 47 21.5 48 27"
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="#292923"
      />
      <circle cx="30" cy="16" r="1.6" fill={strokeColor} />

      {/* White Serene Semar Face (facing left like traditional wayang) */}
      <path
        d="M35 20C30.5 20.5 27.5 23 27 26.5C25.2 27.2 24.5 29 26 30.2C25.5 32 27.5 34.5 32 35C36 35.4 41.5 34.2 44.5 31C46.5 28.8 46.5 24 44 21.5C41.5 19.5 38 19.8 35 20Z"
        fill="#F3EBDD"
        stroke={strokeColor}
        strokeWidth="1.5"
      />
      {/* Serene Eye & Gentle Smile */}
      <path
        d="M31.5 26C33 25 35 25 36.5 26"
        stroke="#102A22"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M27.5 31C29.5 32.2 33 32.2 35.5 31"
        stroke="#8B2E24"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Golden Rotund Body (Mripat/Badan Semar) */}
      <path
        d="M44 29C52 30.5 60 35.5 62 45C63.5 52 59.5 58 53 60L33 60C26.5 58 23.5 51.5 26 44C28 38.5 32 35.5 36 34.5"
        fill="#C5A46D"
        fillOpacity="0.88"
        stroke={strokeColor}
        strokeWidth="1.4"
      />

      {/* Pointing Arm (Left Hand Pointing Forward) */}
      <path
        d="M38 38L23 48.5L17 50.5"
        stroke="#F3EBDD"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="29" cy="44" r="2.2" stroke="#F3EBDD" strokeWidth="1.1" fill={bgFill} />

      {/* Rear Arm Akimbo */}
      <path
        d="M49 35L62 31.5L63.5 45"
        stroke="#C5A46D"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Poleng / Kawung Checkered Sarong Base */}
      <path
        d="M31 53C38 51 50 51 58 53C61 57 60 64 55 67L32 67C29 63 29 57 31 53Z"
        fill="#181814"
        stroke={strokeColor}
        strokeWidth="1.3"
      />
      {/* Poleng Checkered Diamonds */}
      <path
        d="M37 56L40 53.5L43 56L40 58.5Z M46 56L49 53.5L52 56L49 58.5Z M34 62L37 59.5L40 62L37 64.5Z M43 62L46 59.5L49 62L46 64.5Z M52 62L55 59.5L57 62L55 64.5Z"
        fill="#F3EBDD"
      />
      {/* Dodot Red Accent */}
      <path
        d="M36 53C39 56.5 44 57 48 54"
        stroke="#A13D2D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Grounding Feet */}
      <path
        d="M33 67H41M46 67H55"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
