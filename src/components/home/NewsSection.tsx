import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/heritage/SectionHeading";
import { NewsCard } from "@/components/content/NewsCard";
import { FadeInSection } from "@/components/heritage/MotionWrappers";
import type { NewsArticle } from "@/types/database";

export function NewsSection({ news }: { news: NewsArticle[] }) {
  const lead = news.find((n) => n.is_featured) ?? news[0];
  const supporting = news.filter((n) => n.id !== lead?.id).slice(0, 3);

  return (
    <section className="relative py-14 sm:py-20 lg:py-28 bg-warm-white border-y border-gold/25">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Warta & Editorial"
              title="Berita dan Pengumuman."
              description="Liputan kegiatan, gagasan pemuda, serta informasi resmi Karang Taruna SEMAR."
            />
            <Link
              href="/berita"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-forest text-forest text-sm font-semibold hover:bg-forest hover:text-gold transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Arsip Berita</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {lead && (
            <div className="space-y-8">
              <NewsCard article={lead} featured />

              {supporting.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {supporting.map((article) => (
                    <NewsCard key={article.id} article={article} />
                  ))}
                </div>
              )}
            </div>
          )}
        </FadeInSection>
      </div>
    </section>
  );
}
