"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GununganDecorationProps {
  className?: string;
  animate?: boolean;
  compact?: boolean;
}

/**
 * Ilustrasi Gunungan (Kayon) Wayang Kulit Jawa —
 * Simetris, berukir tatah sungging, bermotif Pohon Kalpataru dan Gapura Joglo.
 */
export function GununganDecoration({
  className,
  animate = true,
  compact = false,
}: GununganDecorationProps) {
  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 18, scale: 0.97 } : false}
      animate={animate ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={cn("relative select-none", className)}
    >
      {/* Subtle Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-gold/10 blur-3xl"
      />

      <motion.svg
        viewBox="0 0 460 580"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "w-full h-auto drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]",
          compact && "max-w-[300px]"
        )}
        animate={
          animate
            ? {
                y: [0, -6, 0],
              }
            : undefined
        }
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        role="img"
        aria-label="Ilustrasi Gunungan Wayang Kulit Jawa Karang Taruna SEMAR"
      >
        <defs>
          <linearGradient id="gununganGold" x1="230" y1="20" x2="230" y2="555" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E6CFA3" />
            <stop offset="45%" stopColor="#C5A46D" />
            <stop offset="100%" stopColor="#9D7D47" />
          </linearGradient>
          <linearGradient id="gununganBody" x1="230" y1="30" x2="230" y2="540" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D473A" />
            <stop offset="60%" stopColor="#123127" />
            <stop offset="100%" stopColor="#0C211A" />
          </linearGradient>
          <radialGradient id="gununganHalo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(230 280) rotate(90) scale(230 180)">
            <stop offset="0%" stopColor="#C5A46D" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#C5A46D" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sacred Background Halo Rings */}
        <circle cx="230" cy="295" r="215" fill="url(#gununganHalo)" />
        <circle cx="230" cy="295" r="204" stroke="#C5A46D" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="230" cy="295" r="172" stroke="#C5A46D" strokeOpacity="0.14" strokeWidth="1" />

        {/* Outer Carved Silhouette (Kayon) */}
        <path
          d="M230 24
             C248 64, 272 95, 294 128
             C306 146, 300 162, 314 178
             C338 205, 355 232, 368 265
             C376 286, 369 304, 382 324
             C398 350, 404 388, 396 426
             C388 464, 368 492, 344 514
             L116 514
             C92 492, 72 464, 64 426
             C56 388, 62 350, 78 324
             C91 304, 84 286, 92 265
             C105 232, 122 205, 146 178
             C160 162, 154 146, 166 128
             C188 95, 212 64, 230 24 Z"
          fill="url(#gununganBody)"
          stroke="url(#gununganGold)"
          strokeWidth="2.8"
        />

        {/* Inner Filigree Border */}
        <path
          d="M230 44
             C246 80, 268 110, 286 140
             C315 186, 346 232, 362 290
             C378 348, 386 410, 364 458
             C352 482, 336 496, 324 503
             L136 503
             C124 496, 108 482, 96 458
             C74 410, 82 348, 98 290
             C114 232, 145 186, 174 140
             C192 110, 214 80, 230 44 Z"
          stroke="url(#gununganGold)"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />

        {/* Pinnacle Flame / Mustaka */}
        <path d="M230 16 L236 32 L230 44 L224 32 Z" fill="url(#gununganGold)" />
        <circle cx="230" cy="64" r="5" fill="#183B30" stroke="url(#gununganGold)" strokeWidth="1.5" />

        {/* Central Tree of Life (Kalpataru) Trunk */}
        <path
          d="M230 84 L230 392"
          stroke="url(#gununganGold)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M222 392 C222 342, 224 290, 230 220 C236 290, 238 342, 238 392 Z"
          fill="url(#gununganGold)"
          fillOpacity="0.22"
        />

        {/* Symmetrical Kalpataru Branches — Upper Tier */}
        <path
          d="M230 148 C208 134, 186 132, 168 148 C184 152, 204 158, 230 168"
          stroke="url(#gununganGold)"
          strokeWidth="1.7"
          fill="#C5A46D"
          fillOpacity="0.12"
        />
        <path
          d="M230 148 C252 134, 274 132, 292 148 C276 152, 256 158, 230 168"
          stroke="url(#gununganGold)"
          strokeWidth="1.7"
          fill="#C5A46D"
          fillOpacity="0.12"
        />

        {/* Symmetrical Kalpataru Branches — Middle Tier */}
        <path
          d="M230 222 C194 196, 152 198, 128 228 C154 234, 186 238, 230 250"
          stroke="url(#gununganGold)"
          strokeWidth="1.9"
          fill="#C5A46D"
          fillOpacity="0.15"
        />
        <path
          d="M230 222 C266 196, 308 198, 332 228 C306 234, 274 238, 230 250"
          stroke="url(#gununganGold)"
          strokeWidth="1.9"
          fill="#C5A46D"
          fillOpacity="0.15"
        />

        {/* Floral Scrollwork Spirals (Ukel) — Left & Right */}
        <path
          d="M168 206 C152 196, 138 208, 148 220 C155 228, 168 220, 164 212"
          stroke="url(#gununganGold)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M292 206 C308 196, 322 208, 312 220 C305 228, 292 220, 296 212"
          stroke="url(#gununganGold)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Symmetrical Kalpataru Branches — Lower Canopy */}
        <path
          d="M230 296 C182 262, 130 272, 102 312 C136 314, 180 318, 230 330"
          stroke="url(#gununganGold)"
          strokeWidth="2"
          fill="#C5A46D"
          fillOpacity="0.14"
        />
        <path
          d="M230 296 C278 262, 330 272, 358 312 C324 314, 280 318, 230 330"
          stroke="url(#gununganGold)"
          strokeWidth="2"
          fill="#C5A46D"
          fillOpacity="0.14"
        />

        {/* Lotus & Leaf Medallions on Canopy */}
        <circle cx="152" cy="296" r="10" stroke="url(#gununganGold)" strokeWidth="1.4" fill="#102A22" />
        <circle cx="152" cy="296" r="3.5" fill="url(#gununganGold)" />
        <circle cx="308" cy="296" r="10" stroke="url(#gununganGold)" strokeWidth="1.4" fill="#102A22" />
        <circle cx="308" cy="296" r="3.5" fill="url(#gununganGold)" />

        <circle cx="188" cy="182" r="7" stroke="url(#gununganGold)" strokeWidth="1.2" fill="#102A22" />
        <circle cx="272" cy="182" r="7" stroke="url(#gununganGold)" strokeWidth="1.2" fill="#102A22" />

        {/* Central Heart Emblem (Candra / Kuncup Teratai) */}
        <path
          d="M230 165 C245 182, 252 204, 230 226 C208 204, 215 182, 230 165 Z"
          fill="#102A22"
          stroke="url(#gununganGold)"
          strokeWidth="1.8"
        />
        <circle cx="230" cy="196" r="5" fill="url(#gununganGold)" />

        {/* Lower Pendopo / Gapura Temple Base */}
        <path
          d="M148 394 L230 344 L312 394 Z"
          fill="#102A22"
          stroke="url(#gununganGold)"
          strokeWidth="2"
        />
        <path
          d="M174 394 L230 360 L286 394"
          stroke="url(#gununganGold)"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />

        {/* Gapura Pillars & Sanctuary Door */}
        <rect
          x="162"
          y="394"
          width="136"
          height="94"
          fill="#0F261E"
          stroke="url(#gununganGold)"
          strokeWidth="1.8"
        />
        <rect
          x="198"
          y="414"
          width="64"
          height="74"
          rx="32"
          fill="#183B30"
          stroke="url(#gununganGold)"
          strokeWidth="1.6"
        />
        <line x1="230" y1="414" x2="230" y2="488" stroke="url(#gununganGold)" strokeWidth="1.4" />
        <circle cx="218" cy="454" r="3" fill="url(#gununganGold)" />
        <circle cx="242" cy="454" r="3" fill="url(#gununganGold)" />

        {/* Flanking Ornamental Wings at Base */}
        <path
          d="M162 436 C132 426, 114 446, 108 474 C126 474, 144 470, 162 464"
          stroke="url(#gununganGold)"
          strokeWidth="1.6"
          fill="#C5A46D"
          fillOpacity="0.14"
        />
        <path
          d="M298 436 C328 426, 346 446, 352 474 C334 474, 316 470, 298 464"
          stroke="url(#gununganGold)"
          strokeWidth="1.6"
          fill="#C5A46D"
          fillOpacity="0.14"
        />

        {/* Pedestal / Lemahan Base */}
        <rect
          x="96"
          y="506"
          width="268"
          height="16"
          rx="4"
          fill="#183B30"
          stroke="url(#gununganGold)"
          strokeWidth="1.8"
        />
        <rect
          x="74"
          y="522"
          width="312"
          height="12"
          rx="4"
          fill="#102A22"
          stroke="url(#gununganGold)"
          strokeWidth="1.6"
        />
        {/* Handle (Gapit) */}
        <rect
          x="224"
          y="534"
          width="12"
          height="36"
          rx="4"
          fill="url(#gununganGold)"
        />
      </motion.svg>
    </motion.div>
  );
}
