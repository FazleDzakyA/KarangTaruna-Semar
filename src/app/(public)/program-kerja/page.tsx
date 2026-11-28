import React from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { ProgramFilterList } from "@/components/content/ProgramFilterList";
import { getDepartments, getPrograms } from "@/lib/services/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Program Kerja",
  description:
    "Daftar program kerja Karang Taruna SEMAR Kelurahan Mangunsari Asri lintas tujuh bidang.",
};

export default async function ProgramKerjaPage() {
  const [programs, departments] = await Promise.all([
    getPrograms(),
    getDepartments(),
  ]);

  return (
    <>
      <PageBanner
        eyebrow="Aksi Nyata Pemuda"
        title="Program Kerja SEMAR"
        description="Rangkaian program kerja terstruktur dari seluruh bidang organisasi yang dapat dipantau progres pelaksanaannya oleh masyarakat."
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Program Kerja" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-parchment">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <ProgramFilterList programs={programs} departments={departments} />
        </div>
      </section>
    </>
  );
}
