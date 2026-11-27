import React from "react";
import { getNews } from "@/lib/services/content";
import { BeritaAdminClient } from "./BeritaAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminBeritaPage() {
  const articles = await getNews(true);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Redaksi & Publikasi
        </p>
        <h1 className="font-serif text-3xl font-bold text-forest mt-1">
          Kelola Berita & Pengumuman
        </h1>
      </div>

      <BeritaAdminClient articles={articles} />
    </div>
  );
}
