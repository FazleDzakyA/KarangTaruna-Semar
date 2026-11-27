import React from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { CalendarInteractive } from "@/components/content/CalendarInteractive";
import { getEvents } from "@/lib/services/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kalender Kegiatan",
  description:
    "Kalender bulanan dan jadwal agenda terdekat Karang Taruna SEMAR Kelurahan Mangunsari Asri.",
};

export default async function KalenderPage() {
  const events = await getEvents();

  return (
    <>
      <PageBanner
        eyebrow="Agenda Organisasi"
        title="Kalender Kegiatan"
        description="Pilih tanggal bertanda emas pada kalender bulanan untuk melihat rincian kegiatan di Kelurahan Mangunsari Asri."
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Kalender Kegiatan" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-parchment">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <CalendarInteractive events={events} />
        </div>
      </section>
    </>
  );
}
