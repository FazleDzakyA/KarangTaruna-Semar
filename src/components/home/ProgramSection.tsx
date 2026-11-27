import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/heritage/SectionHeading";
import { ProgramCard } from "@/components/content/ProgramCard";
import {
  FadeInSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/heritage/MotionWrappers";
import type { Program } from "@/types/database";

export function ProgramSection({ programs }: { programs: Program[] }) {
  const featured = programs.filter((p) => p.is_featured).slice(0, 6);
  const items = featured.length > 0 ? featured : programs.slice(0, 6);

  return (
    <section className="relative py-14 sm:py-20 lg:py-28 bg-forest text-warm-white overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-batik-parang opacity-20"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Program Kerja"
              title="Bergerak Melalui Aksi Nyata."
              description="Rencana kerja unggulan lintas bidang yang dirancang untuk menjawab kebutuhan sosial, budaya, dan kreativitas warga."
              theme="dark"
            />
            <Link
              href="/program-kerja"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold text-deep-forest text-sm font-semibold hover:bg-gold-soft transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Semua Program Kerja</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeInSection>

        <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((program) => (
            <StaggerItem key={program.id}>
              <ProgramCard program={program} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
