import React from "react";
import { getDepartments, getGalleries } from "@/lib/services/content";
import { GaleriAdminClient } from "./GaleriAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminGaleriPage() {
  const [galleries, departments] = await Promise.all([
    getGalleries(),
    getDepartments(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Dokumentasi Visual
        </p>
        <h1 className="font-serif text-3xl font-bold text-forest mt-1">
          Kelola Galeri Kegiatan
        </h1>
      </div>

      <GaleriAdminClient galleries={galleries} departments={departments} />
    </div>
  );
}
