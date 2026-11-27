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
 * Ilustrasi Triple Gunungan (Kayon) Wayang Kulit Jawa —
 * Terinspirasi dari komposisi simetris 3 Gunungan: dua kayon bayangan keemasan
 * mengapit Gunungan utama berukir sulur ukel, pohon hayat, dan gapura Joglo berteralis berlian.
 */
function SingleGununganPaths({
  goldFill,
  darkFill,
}: {
  goldFill: string;
  darkFill: string;
}) {
  return (
    <g>
      {/* Outer Kayon Silhouette */}
      <path
        d="M230 22
           C252 68, 282 118, 312 168
           C342 218, 376 266, 388 322
           C398 370, 384 414, 356 446
           C342 462, 344 486, 336 502
           C328 514, 308 518, 282 518
           L178 518
           C152 518, 132 514, 124 502
           C116 486, 118 462, 104 446
           C76 414, 62 370, 72 322
           C84 266, 118 218, 148 168
           C178 118, 208 68, 230 22 Z"
        fill={darkFill}
        stroke={goldFill}
        strokeWidth="3.5"
      />

      {/* Inner Gold Frame */}
      <path
        d="M230 40
           C250 84, 278 130, 306 178
           C334 226, 366 272, 376 324
           C384 366, 372 406, 346 436
           C334 450, 336 476, 328 494
           C322 504, 304 508, 280 508
           L180 508
           C156 508, 138 504, 132 494
           C124 476, 126 450, 114 436
           C88 406, 76 366, 84 324
           C94 272, 126 226, 154 178
           C182 130, 210 84, 230 40 Z"
        fill="none"
        stroke={goldFill}
        strokeWidth="2.2"
      />

      {/* Central Kalpataru Trunk & Medallion */}
      <path
        d="M222 332 L224 146 L230 132 L236 146 L238 332 Z"
        fill={goldFill}
      />
      <circle cx="230" cy="144" r="11" fill={darkFill} stroke={goldFill} strokeWidth="3.2" />
      <circle cx="230" cy="144" r="4.5" fill={goldFill} />

      {/* Intricate Symmetrical Ukel Scrollwork — Tier 1 (Apex) */}
      <path
        d="M230 74 C216 84, 214 98, 224 104 C230 107, 230 98, 224 96
           M230 74 C244 84, 246 98, 236 104 C230 107, 230 98, 236 96"
        stroke={goldFill}
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M228 106 C204 108, 194 126, 206 136 C214 142, 222 134, 216 128
           M232 106 C256 108, 266 126, 254 136 C246 142, 238 134, 244 128"
        stroke={goldFill}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Intricate Symmetrical Ukel Scrollwork — Tier 2 */}
      <path
        d="M225 168 C192 152, 166 174, 178 196 C188 212, 210 202, 202 188 C196 178, 184 184, 188 192
           M235 168 C268 152, 294 174, 282 196 C272 212, 250 202, 258 188 C264 178, 276 184, 272 192"
        stroke={goldFill}
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Intricate Symmetrical Ukel Scrollwork — Tier 3 (Wide Canopy) */}
      <path
        d="M224 218 C178 196, 134 226, 148 258 C158 280, 188 272, 184 252 C180 238, 162 242, 166 254
           M236 218 C282 196, 326 226, 312 258 C302 280, 272 272, 276 252 C280 238, 298 242, 294 254"
        stroke={goldFill}
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Outer Canopy Foliage Curls */}
      <path
        d="M150 278 C118 266, 94 294, 108 320 C118 338, 142 330, 136 314
           M310 278 C342 266, 366 294, 352 320 C342 338, 318 330, 324 314"
        stroke={goldFill}
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M224 268 C184 258, 162 292, 182 314 C194 326, 212 316, 206 302
           M236 268 C276 258, 298 292, 278 314 C266 326, 248 316, 254 302"
        stroke={goldFill}
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Symmetrical Guardian Wings & Medallions Above Joglo Roof */}
      <path
        d="M174 332 C142 314, 106 326, 98 358 C122 356, 148 352, 174 358 Z
           M286 332 C318 314, 354 326, 362 358 C338 356, 312 352, 286 358 Z"
        fill={goldFill}
        fillOpacity="0.24"
        stroke={goldFill}
        strokeWidth="2.4"
      />
      <circle cx="146" cy="342" r="10" fill={darkFill} stroke={goldFill} strokeWidth="2.6" />
      <circle cx="146" cy="342" r="4" fill={goldFill} />
      <circle cx="314" cy="342" r="10" fill={darkFill} stroke={goldFill} strokeWidth="2.6" />
      <circle cx="314" cy="342" r="4" fill={goldFill} />

      {/* Traditional Joglo Stepped Roof */}
      <path
        d="M152 396 L230 330 L308 396 Z"
        fill={darkFill}
        stroke={goldFill}
        strokeWidth="2.8"
      />
      <line x1="176" y1="376" x2="284" y2="376" stroke={goldFill} strokeWidth="2.2" />
      <line x1="194" y1="360" x2="266" y2="360" stroke={goldFill} strokeWidth="2.2" />
      <line x1="210" y1="346" x2="250" y2="346" stroke={goldFill} strokeWidth="2.2" />

      {/* Joglo Pavilion Lattice Base (Diamond Teralis) */}
      <rect
        x="162"
        y="398"
        width="136"
        height="58"
        fill={darkFill}
        stroke={goldFill}
        strokeWidth="2.6"
      />
      {/* Pillars & Diamond Motifs */}
      <line x1="184" y1="398" x2="184" y2="456" stroke={goldFill} strokeWidth="2.4" />
      <line x1="276" y1="398" x2="276" y2="456" stroke={goldFill} strokeWidth="2.4" />
      <path
        d="M198 398 L214 427 L198 456 L184 427 Z
           M230 398 L246 427 L230 456 L214 427 Z
           M262 398 L276 427 L262 456 L246 427 Z"
        stroke={goldFill}
        strokeWidth="2.2"
        fill="none"
      />

      {/* Base Lower Scroll Wings */}
      <path
        d="M162 426 C132 418, 114 440, 128 458 C138 470, 156 462, 152 448
           M298 426 C328 418, 346 440, 332 458 C322 470, 304 462, 308 448"
        stroke={goldFill}
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Stepped Lemahan Pedestal */}
      <rect x="148" y="462" width="164" height="12" rx="2" fill={darkFill} stroke={goldFill} strokeWidth="2.2" />
      <rect x="136" y="478" width="188" height="14" rx="2" fill={darkFill} stroke={goldFill} strokeWidth="2.2" />
      <line x1="142" y1="500" x2="318" y2="500" stroke={goldFill} strokeWidth="2.4" />

      {/* Handle / Gapit */}
      <rect
        x="223"
        y="518"
        width="14"
        height="48"
        rx="6"
        fill={goldFill}
      />
    </g>
  );
}

export function GununganDecoration({
  className,
  animate = true,
  compact = false,
}: GununganDecorationProps) {
  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 20, scale: 0.97 } : false}
      animate={animate ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className={cn("relative select-none", className)}
    >
      {/* Ambient Golden Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-gold/15 blur-3xl"
      />

      <motion.svg
        viewBox="0 0 640 580"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "w-full h-auto drop-shadow-[0_24px_48px_rgba(0,0,0,0.48)]",
          compact && "max-w-[320px]"
        )}
        animate={animate ? { y: [0, -7, 0] } : undefined}
        transition={{
          duration: 7.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        role="img"
        aria-label="Ilustrasi Triple Gunungan Wayang Kulit Jawa Karang Taruna SEMAR"
      >
        <defs>
          <linearGradient id="tripleGold" x1="230" y1="20" x2="230" y2="560" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EFE0BD" />
            <stop offset="50%" stopColor="#C5A46D" />
            <stop offset="100%" stopColor="#A68249" />
          </linearGradient>
          <linearGradient id="wingGold" x1="230" y1="20" x2="230" y2="560" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3EBDD" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#C5A46D" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {/* Left Flanking Translucent Gunungan */}
        <g transform="translate(-42, 42) rotate(-21 230 340) scale(0.84)" opacity="0.52">
          <SingleGununganPaths goldFill="url(#wingGold)" darkFill="#123127" />
        </g>

        {/* Right Flanking Translucent Gunungan */}
        <g transform="translate(222, 42) rotate(21 230 340) scale(0.84)" opacity="0.52">
          <SingleGununganPaths goldFill="url(#wingGold)" darkFill="#123127" />
        </g>

        {/* Center Hero Gunungan */}
        <g transform="translate(90, 6)">
          <SingleGununganPaths goldFill="url(#tripleGold)" darkFill="#0F231C" />
        </g>
      </motion.svg>
    </motion.div>
  );
}
