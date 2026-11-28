import React from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { GalleryBrowser } from "@/components/content/GalleryBrowser";
import { getGalleries } from "@/lib/services/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dokumentasi dan Galeri",
  description:
    "Arsip dokumentasi visual kegiatan pengabdian masyarakat, seni budaya, olahraga, kerohanian, ekonomi kreatif, dan media komunikasi Karang Taruna SEMAR.",
};

export default async function GaleriPage() {
  const galleries = await getGalleries();

  return (
    <>
      <PageBanner
        eyebrow="Arsip Visual"
        title="Dokumentasi & Galeri"
        description="Cerita dalam setiap kegiatan Karang Taruna SEMAR di Kelurahan Mangunsari Asri. Klik foto untuk membuka tampilan lightbox atau jelajahi per album."
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Dokumentasi & Galeri" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-parchment">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <GalleryBrowser albums={galleries} />
        </div>
      </section>
    </>
  );
}
