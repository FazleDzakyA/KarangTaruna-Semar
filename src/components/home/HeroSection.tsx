"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { GununganDecoration } from "@/components/heritage/GununganDecoration";
import type { OrganizationProfile } from "@/types/database";

interface HeroSectionProps {
  org: OrganizationProfile;
}

export function HeroSection({ org }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-deep-forest via-forest to-deep-forest text-warm-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
      {/* Subtle Batik Pattern Overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-batik-parang opacity-35"
        aria-hidden="true"
      />

      {/* Subtle Radial Warmth */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[540px] w-[540px] rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Decorative Gold Framing Lines */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6 sm:space-y-7"
          >
            {/* Organization Identity Eyebrow */}
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-deep-forest/70 border border-gold/35">
              <span className="h-2 w-2 rounded-full bg-gold" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                KARANG TARUNA KELURAHAN MANGUNSARI ASRI
              </span>
            </div>

            {/* Decorative Gold Line */}
            <div className="flex items-center gap-4" aria-hidden="true">
              <div className="h-px w-14 bg-gold" />
              <span className="font-editorial italic text-lg text-gold-soft">
                Javanese Heritage · Pengabdian Pemuda
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem] font-bold leading-[1.12] tracking-tight text-warm-white">
              {org.hero_headline}
            </h1>

            {/* Subheadline */}
            <p className="max-w-xl text-base sm:text-lg text-parchment/85 leading-relaxed">
              {org.hero_subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                href="/profil"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gold text-deep-forest font-semibold text-sm tracking-wide hover:bg-gold-soft transition-all shadow-[0_10px_28px_rgba(197,164,109,0.28)]"
              >
                <span>Kenali SEMAR</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/program-kerja"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl border border-gold/55 text-warm-white font-semibold text-sm tracking-wide hover:bg-warm-white/10 hover:border-gold transition-all"
              >
                <Compass className="h-4 w-4 text-gold" />
                <span>Lihat Kegiatan</span>
              </Link>
            </div>

            {/* Editorial Slogan Strip */}
            <div className="pt-6 mt-4 border-t border-gold/20 flex flex-wrap items-center justify-between gap-4 text-xs text-parchment/75">
              <p className="font-editorial italic text-base sm:text-lg text-gold-soft">
                &ldquo;{org.slogan}&rdquo;
              </p>
              <span className="uppercase tracking-[0.18em] text-[11px] text-sage">
                Periode Aktif {org.active_period}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Gunungan Wayang Artwork */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[440px]">
              <GununganDecoration />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
