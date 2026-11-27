import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { getNewsBySlug } from "@/lib/services/content";
import { formatTanggalIndonesia } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) return { title: "Berita Tidak Ditemukan" };
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) notFound();

  const thumb = article.thumbnail_url || "/images/placeholders/editorial-hero.svg";
  const paragraphs = article.content.split(/\n\n+/).filter(Boolean);

  return (
    <>
      <PageBanner
        eyebrow={article.category}
        title={article.title}
        description={article.summary}
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Berita", href: "/berita" },
          { label: article.title },
        ]}
      />

      <article className="py-14 sm:py-20 bg-parchment">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/berita"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Daftar Berita</span>
            </Link>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-charcoal/75">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-gold" />
                {formatTanggalIndonesia(article.published_at, true)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-gold" />
                {article.author_name}
              </span>
            </div>
          </div>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-gold/40 bg-deep-forest shadow-lg">
            <Image
              src={thumb}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="rounded-2xl bg-warm-white border border-gold/30 p-7 sm:p-10 space-y-5">
            {paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "editorial-dropcap text-base sm:text-lg text-charcoal/90 leading-relaxed"
                    : "text-base sm:text-lg text-charcoal/85 leading-relaxed"
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
