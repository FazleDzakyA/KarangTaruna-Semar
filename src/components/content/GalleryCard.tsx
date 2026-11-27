"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Images, MapPin } from "lucide-react";
import { GALLERY_CATEGORY_LABELS } from "@/lib/data/placeholder";
import { formatTanggalIndonesia } from "@/lib/utils";
import type { GalleryAlbum } from "@/types/database";

interface GalleryCardProps {
  album: GalleryAlbum;
  onOpenLightbox?: (album: GalleryAlbum) => void;
}

export function GalleryCard({ album, onOpenLightbox }: GalleryCardProps) {
  const cover = album.cover_url || "/images/placeholders/editorial-hero.svg";
  const count = album.media?.length ?? 1;

  return (
    <article className="group rounded-2xl bg-warm-white border border-gold/30 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_18px_40px_rgba(24,59,48,0.10)] flex flex-col">
      <button
        type="button"
        onClick={() => onOpenLightbox?.(album)}
        className="relative aspect-[16/11] w-full overflow-hidden bg-deep-forest text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        aria-label={`Buka galeri ${album.title}`}
      >
        <Image
          src={cover}
          alt={album.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/75 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-deep-forest/90 text-gold text-[11px] font-semibold border border-gold/35">
            {GALLERY_CATEGORY_LABELS[album.category]}
          </span>
        </div>
        <div className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-deep-forest/85 text-warm-white text-xs border border-gold/30">
          <Images className="h-3.5 w-3.5 text-gold" />
          <span>{count} Foto</span>
        </div>
      </button>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 text-xs text-charcoal/65 mb-2">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-gold" />
              {formatTanggalIndonesia(album.event_date)}
            </span>
            <span>·</span>
            <span>{album.year}</span>
          </div>
          <h3 className="font-serif text-lg sm:text-xl font-semibold text-forest leading-snug mb-2">
            {album.title}
          </h3>
          <p className="text-sm text-charcoal/80 line-clamp-2">
            {album.description}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-gold/20 flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1 text-charcoal/65 truncate">
            <MapPin className="h-3.5 w-3.5 text-gold shrink-0" />
            <span className="truncate">{album.location}</span>
          </span>
          <Link
            href={`/galeri/${album.slug}`}
            className="font-semibold text-forest hover:text-gold transition-colors shrink-0"
          >
            Detail Album →
          </Link>
        </div>
      </div>
    </article>
  );
}
