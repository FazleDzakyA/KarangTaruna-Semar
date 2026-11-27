import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/heritage/SectionHeading";
import { CalendarInteractive } from "@/components/content/CalendarInteractive";
import { FadeInSection } from "@/components/heritage/MotionWrappers";
import type { CalendarEvent } from "@/types/database";

export function CalendarSection({ events }: { events: CalendarEvent[] }) {
  return (
    <section className="relative py-14 sm:py-20 lg:py-28 bg-parchment bg-batik-kawung">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Kalender Kegiatan"
              title="Agenda Terjadwal Masyarakat & Pemuda."
              description="Pantau jadwal rapat, kerja bakti, pentas seni, hingga pelatihan kreatif di Kelurahan Mangunsari Asri."
            />
            <Link
              href="/kalender"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold transition-colors shrink-0"
            >
              <span>Lihat Kalender Penuh</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <CalendarInteractive events={events} maxUpcoming={4} />
        </FadeInSection>
      </div>
    </section>
  );
}
