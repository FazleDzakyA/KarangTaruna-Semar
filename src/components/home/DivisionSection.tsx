import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/heritage/SectionHeading";
import { DivisionCard } from "@/components/organization/DivisionCard";
import {
  FadeInSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/heritage/MotionWrappers";
import { cn } from "@/lib/utils";
import type { Department } from "@/types/database";

export function DivisionSection({
  departments,
}: {
  departments: Department[];
}) {
  return (
    <section className="relative py-14 sm:py-20 lg:py-28 bg-parchment">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Bidang Organisasi"
              title="Tujuh Pilar Penggerak SEMAR."
              description="Setiap bidang memiliki fokus pengabdian dan ruang kolaborasi agar program kepemudaan berjalan terarah dan berdampak."
            />
            <Link
              href="/bidang"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold transition-colors shrink-0"
            >
              <span>Jelajahi Semua Bidang</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeInSection>

        <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {departments.map((dept, index) => {
            const spanClass =
              departments.length === 7 && index >= 3
                ? "lg:col-span-3"
                : departments.length === 7 && index < 3
                ? "lg:col-span-4"
                : departments.length % 4 === 0
                ? "lg:col-span-3"
                : "lg:col-span-4";
            return (
              <StaggerItem key={dept.id} className={cn("h-full", spanClass)}>
                <DivisionCard department={dept} index={index} />
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
