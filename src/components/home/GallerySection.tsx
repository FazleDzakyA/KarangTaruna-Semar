import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/heritage/SectionHeading";
import { GalleryBrowser } from "@/components/content/GalleryBrowser";
import { FadeInSection } from "@/components/heritage/MotionWrappers";
import type { GalleryAlbum } from "@/types/database";

export function GallerySection({ galleries }: { galleries: GalleryAlbum[] }) {
  return (
    <section className="relative py-14 sm:py-20 lg:py-28 bg-parchment">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Dokumentasi"
              title="Cerita dalam Setiap Kegiatan."
              description="Rekam jejak visual kebersamaan pemuda dan masyarakat Kelurahan Mangunsari Asri."
            />
            <Link
              href="/galeri"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold transition-colors shrink-0"
            >
              <span>Buka Arsip Galeri Lengkap</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <GalleryBrowser albums={galleries} maxItems={6} />
        </FadeInSection>
      </div>
    </section>
  );
}
