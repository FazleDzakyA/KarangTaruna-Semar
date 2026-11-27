import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/heritage/SectionHeading";
import { MemberCard } from "@/components/organization/MemberCard";
import {
  FadeInSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/heritage/MotionWrappers";
import type { MemberAssignment } from "@/types/database";

interface OrganizationSectionProps {
  assignments: MemberAssignment[];
  activePeriod: string;
}

export function OrganizationSection({
  assignments,
  activePeriod,
}: OrganizationSectionProps) {
  const pengurusInti = assignments.filter(
    (a) => a.position?.category === "pengurus_inti"
  );

  return (
    <section className="relative py-14 sm:py-20 lg:py-28 bg-warm-white border-y border-gold/25">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow={`Pengurus Inti · Periode ${activePeriod}`}
              title="Satu Wadah, Banyak Kontribusi."
              description="Sinergi kepemimpinan pengurus inti bersama tujuh bidang organisasi dalam menggerakkan potensi pemuda Kelurahan Mangunsari Asri. Klik kartu pengurus untuk melihat profil lengkap & kontak."
            />
            <Link
              href="/struktur-organisasi"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-forest text-forest text-sm font-semibold hover:bg-forest hover:text-gold transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Lihat Struktur Lengkap</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeInSection>

        <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pengurusInti.map((assignment) => (
            <StaggerItem key={assignment.id}>
              <MemberCard assignment={assignment} variant="compact" className="h-full" />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
