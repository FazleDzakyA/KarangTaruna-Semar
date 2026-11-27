"use client";

import React, { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react";
import { GalleryCard } from "@/components/content/GalleryCard";
import { GALLERY_CATEGORY_LABELS } from "@/lib/data/placeholder";
import { cn, formatTanggalIndonesia } from "@/lib/utils";
import type { GalleryAlbum, GalleryCategory } from "@/types/database";

interface GalleryBrowserProps {
  albums: GalleryAlbum[];
  maxItems?: number;
}

export function GalleryBrowser({ albums, maxItems }: GalleryBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [activeAlbum, setActiveAlbum] = useState<GalleryAlbum | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const years = useMemo(() => {
    const uniq = Array.from(new Set(albums.map((a) => a.year))).sort(
      (a, b) => b - a
    );
    return uniq;
  }, [albums]);

  const filtered = useMemo(() => {
    const res = albums.filter((album) => {
      const catOk =
        selectedCategory === "all" || album.category === selectedCategory;
      const yearOk =
        selectedYear === "all" || String(album.year) === selectedYear;
      return catOk && yearOk;
    });
    return maxItems ? res.slice(0, maxItems) : res;
  }, [albums, selectedCategory, selectedYear, maxItems]);

  const activeMediaList = useMemo(() => {
    if (!activeAlbum) return [];
    if (activeAlbum.media && activeAlbum.media.length > 0) {
      return activeAlbum.media;
    }
    return [
      {
        id: "cover",
        gallery_id: activeAlbum.id,
        image_url:
          activeAlbum.cover_url || "/images/placeholders/editorial-hero.svg",
        caption: activeAlbum.title,
        sort_order: 1,
        created_at: activeAlbum.created_at,
        updated_at: activeAlbum.updated_at,
      },
    ];
  }, [activeAlbum]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!activeAlbum) return;
      if (e.key === "Escape") setActiveAlbum(null);
      if (e.key === "ArrowRight") {
        setSlideIndex((prev) => (prev + 1) % activeMediaList.length);
      }
      if (e.key === "ArrowLeft") {
        setSlideIndex(
          (prev) => (prev - 1 + activeMediaList.length) % activeMediaList.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeAlbum, activeMediaList.length]);

  const openAlbum = (album: GalleryAlbum) => {
    setActiveAlbum(album);
    setSlideIndex(0);
  };

  const categories = Object.entries(GALLERY_CATEGORY_LABELS) as [
    GalleryCategory,
    string
  ][];

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "px-3.5 py-2 rounded-full text-xs font-semibold transition-all border",
              selectedCategory === "all"
                ? "bg-forest text-gold border-forest"
                : "bg-warm-white text-charcoal/80 border-gold/35 hover:border-gold"
            )}
          >
            Semua Kategori
          </button>
          {categories.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedCategory(key)}
              className={cn(
                "px-3.5 py-2 rounded-full text-xs font-semibold transition-all border",
                selectedCategory === key
                  ? "bg-forest text-gold border-forest"
                  : "bg-warm-white text-charcoal/80 border-gold/35 hover:border-gold"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label
            htmlFor="gallery-year-filter"
            className="text-xs font-semibold uppercase tracking-wider text-forest/75"
          >
            Tahun:
          </label>
          <select
            id="gallery-year-filter"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="rounded-xl bg-warm-white border border-gold/40 px-3.5 py-2 text-xs font-semibold text-forest focus:outline-none focus:border-forest"
          >
            <option value="all">Semua Tahun</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Editorial Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-warm-white border border-gold/30 p-12 text-center">
          <p className="font-serif text-xl text-forest mb-1">
            Belum ada album pada filter ini
          </p>
          <p className="text-sm text-charcoal/70">
            Silakan ubah kategori atau tahun untuk melihat dokumentasi lainnya.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((album) => (
            <GalleryCard
              key={album.id}
              album={album}
              onOpenLightbox={openAlbum}
            />
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeAlbum && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-deep-forest/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeAlbum.title}
            onClick={() => setActiveAlbum(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl rounded-2xl bg-forest border border-gold/40 overflow-hidden shadow-2xl text-warm-white"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gold/25">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    {GALLERY_CATEGORY_LABELS[activeAlbum.category]}
                  </span>
                  <h4 className="font-serif text-lg sm:text-xl font-semibold">
                    {activeAlbum.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveAlbum(null)}
                  className="p-2 rounded-lg text-parchment/80 hover:text-gold hover:bg-deep-forest transition-colors"
                  aria-label="Tutup lightbox"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] bg-deep-forest">
                <Image
                  src={activeMediaList[slideIndex].image_url}
                  alt={activeMediaList[slideIndex].caption || activeAlbum.title}
                  fill
                  className="object-contain"
                />

                {activeMediaList.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex(
                          (prev) =>
                            (prev - 1 + activeMediaList.length) %
                            activeMediaList.length
                        )
                      }
                      aria-label="Foto sebelumnya"
                      className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-deep-forest/80 border border-gold/40 text-gold flex items-center justify-center hover:bg-gold hover:text-deep-forest transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex(
                          (prev) => (prev + 1) % activeMediaList.length
                        )
                      }
                      aria-label="Foto berikutnya"
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-deep-forest/80 border border-gold/40 text-gold flex items-center justify-center hover:bg-gold hover:text-deep-forest transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-deep-forest/60">
                <div className="space-y-1">
                  <p className="text-sm text-parchment">
                    {activeMediaList[slideIndex].caption ||
                      activeAlbum.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-parchment/70">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-gold" />
                      {formatTanggalIndonesia(activeAlbum.event_date)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-gold" />
                      {activeAlbum.location}
                    </span>
                    <span>
                      Foto {slideIndex + 1} dari {activeMediaList.length}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/galeri/${activeAlbum.slug}`}
                  className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-gold text-deep-forest text-xs font-semibold hover:bg-gold-soft transition-colors shrink-0"
                >
                  Halaman Detail Album
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
