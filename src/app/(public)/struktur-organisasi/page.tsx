import React from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { OrganizationChart } from "@/components/organization/OrganizationChart";
import { MemberCard } from "@/components/organization/MemberCard";
import { BatikDivider } from "@/components/heritage/BatikDivider";
import {
  getOrganizationProfile,
  getOrganizationStructure,
} from "@/lib/services/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Struktur Organisasi",
  description:
    "Susunan Pengurus Inti dan Koordinator Tujuh Bidang Karang Taruna SEMAR Kelurahan Mangunsari Asri.",
};

export default async function StrukturOrganisasiPage() {
  const [org, structure] = await Promise.all([
    getOrganizationProfile(),
    getOrganizationStructure(),
  ]);

  const intiAssignments = structure.assignments.filter(
    (a) => a.position?.category === "pengurus_inti"
  );
  const bidangAssignments = structure.assignments.filter(
    (a) => a.position?.category === "bidang"
  );

  return (
    <>
      <PageBanner
        eyebrow={`Kepengurusan Periode ${org.active_period}`}
        title="Struktur Organisasi"
        description="Tata kelola kepemimpinan kolektif Karang Taruna SEMAR yang terdiri dari 4 Pengurus Inti dan 7 Bidang Organisasi. Klik kartu pengurus untuk melihat profil lengkap serta kontak WhatsApp, Instagram, dan TikTok."
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Struktur Organisasi" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-parchment">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Bagan Koordinasi Hierarkis */}
          <div className="space-y-6">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Bagan Hierarki & Koordinasi
              </span>
              <h2 className="font-serif text-3xl font-semibold text-forest mt-1">
                Garis Koordinasi Kepengurusan
              </h2>
            </div>

            <OrganizationChart
              positions={structure.positions}
              assignments={structure.assignments}
            />
          </div>

          <BatikDivider />

          {/* Pengurus Inti */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Empat Pilar Pimpinan
              </span>
              <h2 className="font-serif text-3xl font-semibold text-forest mt-1">
                Pengurus Inti
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {intiAssignments.map((asg) => (
                <MemberCard key={asg.id} assignment={asg} />
              ))}
            </div>
          </div>

          {/* Koordinator & Pengurus Bidang */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Tujuh Bidang Pelaksana
              </span>
              <h2 className="font-serif text-3xl font-semibold text-forest mt-1">
                Koordinator Bidang Organisasi
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bidangAssignments.map((asg) => (
                <MemberCard key={asg.id} assignment={asg} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
