import React from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { DivisionCard } from "@/components/organization/DivisionCard";
import { getDepartments } from "@/lib/services/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Daftar Bidang Organisasi",
  description:
    "Enam bidang organisasi Karang Taruna SEMAR Kelurahan Mangunsari Asri.",
};

export default async function BidangListPage() {
  const departments = await getDepartments();

  return (
    <>
      <PageBanner
        eyebrow="Struktur Fungsional"
        title="Daftar Bidang Organisasi"
        description="Enam bidang penggerak yang mewadahi bakat, kepedulian sosial, pelestarian budaya, serta inovasi pemuda Mangunsari Asri."
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Daftar Bidang" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-parchment">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, index) => (
              <DivisionCard key={dept.id} department={dept} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
