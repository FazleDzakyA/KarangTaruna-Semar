import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { DepartmentIcon } from "@/components/heritage/DepartmentIcon";
import { MemberCard } from "@/components/organization/MemberCard";
import { ProgramCard } from "@/components/content/ProgramCard";
import { GalleryBrowser } from "@/components/content/GalleryBrowser";
import {
  getDepartmentBySlug,
  getGalleries,
  getOrganizationStructure,
  getPrograms,
} from "@/lib/services/content";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dept = await getDepartmentBySlug(slug);
  if (!dept) {
    return { title: "Bidang Tidak Ditemukan" };
  }
  return {
    title: `Bidang ${dept.name}`,
    description: dept.short_description,
  };
}

export default async function BidangDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const department = await getDepartmentBySlug(slug);
  if (!department) notFound();

  const [structure, programs, galleries] = await Promise.all([
    getOrganizationStructure(),
    getPrograms(department.id),
    getGalleries(department.id),
  ]);

  const deptMembers = structure.assignments.filter(
    (a) => a.department_id === department.id
  );
  const coordinators = deptMembers.filter((a) => a.is_coordinator);
  const members = deptMembers.filter((a) => !a.is_coordinator);

  return (
    <>
      <PageBanner
        eyebrow="Bidang Organisasi SEMAR"
        title={`Bidang ${department.name}`}
        description={department.short_description}
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Bidang", href: "/bidang" },
          { label: department.name },
        ]}
      />

      <section className="py-14 sm:py-20 bg-parchment">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <Link
              href="/bidang"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Daftar Bidang</span>
            </Link>
          </div>

          {/* Deskripsi & Tugas Tanggung Jawab */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-2xl bg-warm-white border border-gold/35 p-7 sm:p-9 space-y-5">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-forest text-gold flex items-center justify-center border border-gold/30">
                  <DepartmentIcon name={department.icon_name} className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Profil Bidang
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest">
                    {department.name}
                  </h2>
                </div>
              </div>

              <p className="text-base text-charcoal/85 leading-relaxed">
                {department.description}
              </p>

              <div className="pt-4 border-t border-gold/20 space-y-3">
                <h3 className="font-serif text-xl font-semibold text-forest">
                  Tugas & Tanggung Jawab
                </h3>
                <ul className="space-y-2.5">
                  {department.duties.map((duty, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm sm:text-base text-charcoal/80"
                    >
                      <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-1" />
                      <span>{duty}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pencapaian */}
            <div className="lg:col-span-5 rounded-2xl bg-forest text-warm-white border border-gold/40 p-7 sm:p-9 space-y-5">
              <div className="flex items-center gap-3">
                <Award className="h-6 w-6 text-gold" />
                <h3 className="font-serif text-2xl font-semibold">
                  Pencapaian & Jejak Karya
                </h3>
              </div>

              {department.achievements.length > 0 ? (
                <ul className="space-y-3.5">
                  {department.achievements.map((ach, i) => (
                    <li
                      key={i}
                      className="rounded-xl bg-deep-forest/70 border border-gold/25 p-4 text-sm text-parchment/90 leading-relaxed"
                    >
                      {ach}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-parchment/75">
                  Catatan pencapaian bidang dapat ditambahkan melalui Dashboard Admin.
                </p>
              )}
            </div>
          </div>

          {/* Koordinator & Anggota */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Tim Penggerak
              </span>
              <h2 className="font-serif text-3xl font-semibold text-forest mt-1">
                Koordinator & Anggota Bidang
              </h2>
            </div>

            {coordinators.length === 0 && members.length === 0 ? (
              <div className="rounded-2xl bg-warm-white border border-gold/30 p-8 text-center text-sm text-charcoal/70">
                Belum ada pengurus yang ditugaskan pada bidang ini.
              </div>
            ) : (
              <div className="space-y-6">
                {coordinators.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {coordinators.map((asg) => (
                      <MemberCard key={asg.id} assignment={asg} />
                    ))}
                  </div>
                )}
                {members.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {members.map((asg) => (
                      <MemberCard key={asg.id} assignment={asg} variant="compact" />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Program Kerja Bidang */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Agenda Aksi
              </span>
              <h2 className="font-serif text-3xl font-semibold text-forest mt-1">
                Program Kerja {department.name}
              </h2>
            </div>

            {programs.length === 0 ? (
              <div className="rounded-2xl bg-warm-white border border-gold/30 p-8 text-center text-sm text-charcoal/70">
                Belum ada program kerja tercatat untuk bidang ini.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {programs.map((program) => (
                  <ProgramCard key={program.id} program={program} />
                ))}
              </div>
            )}
          </div>

          {/* Dokumentasi Bidang */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Arsip Visual
              </span>
              <h2 className="font-serif text-3xl font-semibold text-forest mt-1">
                Dokumentasi Kegiatan
              </h2>
            </div>

            {galleries.length === 0 ? (
              <div className="rounded-2xl bg-warm-white border border-gold/30 p-8 text-center text-sm text-charcoal/70">
                Belum ada album dokumentasi untuk bidang ini.
              </div>
            ) : (
              <GalleryBrowser albums={galleries} />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
