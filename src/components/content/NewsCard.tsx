import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import { cn, formatTanggalIndonesia } from "@/lib/utils";
import type { NewsArticle } from "@/types/database";

interface NewsCardProps {
  article: NewsArticle;
  featured?: boolean;
}

export function NewsCard({ article, featured = false }: NewsCardProps) {
  const thumb = article.thumbnail_url || "/images/placeholders/editorial-hero.svg";

  return (
    <article
      className={cn(
        "group rounded-2xl bg-warm-white border border-gold/30 overflow-hidden transition-all duration-300 hover:border-gold hover:shadow-[0_18px_40px_rgba(24,59,48,0.10)]",
        featured ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-deep-forest",
          featured ? "lg:col-span-6 min-h-[260px] lg:min-h-[360px]" : "aspect-[16/10]"
        )}
      >
        <Image
          src={thumb}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-deep-forest/90 text-gold text-[11px] font-semibold uppercase tracking-[0.14em] border border-gold/35">
          {article.category}
        </span>
      </div>

      <div
        className={cn(
          "flex flex-col justify-between p-6 sm:p-7",
          featured && "lg:col-span-6 lg:p-9"
        )}
      >
        <div>
          <div className="flex items-center gap-2 text-xs text-charcoal/65 mb-3">
            <Calendar className="h-3.5 w-3.5 text-gold" />
            <time dateTime={article.published_at}>
              {formatTanggalIndonesia(article.published_at)}
            </time>
            <span>·</span>
            <span>{article.author_name}</span>
          </div>

          <h3
            className={cn(
              "font-serif font-semibold text-forest leading-snug group-hover:text-deep-forest transition-colors",
              featured ? "text-2xl sm:text-3xl mb-4" : "text-xl mb-2.5"
            )}
          >
            <Link href={`/berita/${article.slug}`}>{article.title}</Link>
          </h3>

          <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed line-clamp-3">
            {article.summary}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-gold/20">
          <Link
            href={`/berita/${article.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest group-hover:text-gold transition-colors"
          >
            <span>Baca Selengkapnya</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
