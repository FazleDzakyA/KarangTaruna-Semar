import React from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { NewsCard } from "@/components/content/NewsCard";
import { getNews } from "@/lib/services/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Berita dan Pengumuman",
  description:
    "Warta kegiatan, artikel editorial, dan pengumuman resmi Karang Taruna SEMAR Kelurahan Mangunsari Asri.",
};

export default async function BeritaPage() {
  const articles = await getNews();
  const lead = articles.find((a) => a.is_featured) ?? articles[0];
  const rest = articles.filter((a) => a.id !== lead?.id);

  return (
    <>
      <PageBanner
        eyebrow="Majalah Digital SEMAR"
        title="Berita & Pengumuman"
        description="Dokumentasi narasi, berita kegiatan warga, serta informasi resmi seputar kepemudaan di Kelurahan Mangunsari Asri."
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Berita & Pengumuman" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-parchment">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          {lead ? (
            <NewsCard article={lead} featured />
          ) : (
            <div className="rounded-2xl bg-warm-white border border-gold/30 p-12 text-center text-charcoal/70">
              Belum ada berita dipublikasikan.
            </div>
          )}

          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
