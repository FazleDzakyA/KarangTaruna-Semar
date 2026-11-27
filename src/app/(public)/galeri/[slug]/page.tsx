import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { GALLERY_CATEGORY_LABELS } from "@/lib/data/placeholder";
import { getGalleries } from "@/lib/services/content";
import { formatTanggalIndonesia } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const galleries = await getGalleries();
  const album = galleries.find((g) => g.slug === slug);
  if (!album) return { title: "Album Tidak Ditemukan" };
  return {
    title: album.title,
    description: album.description,
  };
}

export default async function GaleriDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const galleries = await getGalleries();
  const album = galleries.find((g) => g.slug === slug);
  if (!album) notFound();

  const mediaItems =
    album.media && album.media.length > 0
      ? album.media
      : [
          {
            id: "cover",
            gallery_id: album.id,
            image_url:
              album.cover_url || "/images/placeholders/editorial-hero.svg",
            caption: album.title,
            sort_order: 1,
            created_at: album.created_at,
            updated_at: album.updated_at,
          },
        ];

  return (
    <>
      <PageBanner
        eyebrow={GALLERY_CATEGORY_LABELS[album.category]}
        title={album.title}
        description={album.description}
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Galeri", href: "/galeri" },
          { label: album.title },
        ]}
      />

      <section className="py-14 sm:py-20 bg-parchment">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/galeri"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Galeri</span>
            </Link>

            <div className="flex flex-wrap items-center gap-5 text-sm text-charcoal/75">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-gold" />
                {formatTanggalIndonesia(album.event_date, true)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-gold" />
                {album.location}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mediaItems.map((item) => (
              <figure
                key={item.id}
                className="rounded-2xl bg-warm-white border border-gold/35 overflow-hidden shadow-sm"
              >
                <div className="relative aspect-[16/10] bg-deep-forest">
                  <Image
                    src={item.image_url}
                    alt={item.caption || album.title}
                    fill
                    className="object-cover"
                  />
                </div>
                {item.caption && (
                  <figcaption className="px-5 py-4 text-sm text-charcoal/85">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
