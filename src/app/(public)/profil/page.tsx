import React from "react";
import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { BatikDivider } from "@/components/heritage/BatikDivider";
import { SemarEmblem } from "@/components/heritage/SemarEmblem";
import { getOrganizationProfile } from "@/lib/services/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Profil SEMAR",
  description:
    "Profil resmi, sejarah, filosofi Semar, Gunungan, Joglo, serta visi dan misi Karang Taruna SEMAR Kelurahan Mangunsari Asri.",
};

export default async function ProfilPage() {
  const org = await getOrganizationProfile();

  return (
    <>
      <PageBanner
        eyebrow="Identitas & Jati Diri"
        title="Profil Karang Taruna SEMAR"
        description={`${org.slogan} — Wadah resmi pembinaan dan pemberdayaan generasi muda di ${org.region_name}.`}
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Profil SEMAR" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-parchment">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Overview & Semar Emblem */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Tentang Organisasi
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
                {org.name} — {org.region_name}
              </h2>
              <p className="editorial-dropcap text-base sm:text-lg text-charcoal/85 leading-relaxed">
                {org.description}
              </p>
              <div className="rounded-2xl bg-warm-white border border-gold/30 p-6 sm:p-8 space-y-3">
                <h3 className="font-serif text-2xl font-semibold text-forest">
                  Sejarah & Latar Belakang
                </h3>
                <p className="text-base text-charcoal/80 leading-relaxed">
                  {org.history}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-forest text-warm-white p-8 border border-gold/40 text-center space-y-5 shadow-xl">
                <SemarEmblem size={88} variant="gold" className="mx-auto" />
                <div>
                  <p className="font-serif text-2xl font-bold text-gold">
                    {org.short_name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-parchment/80 mt-1">
                    {org.region_name}
                  </p>
                </div>
                <p className="font-editorial italic text-lg text-gold-soft leading-relaxed">
                  &ldquo;{org.slogan}&rdquo;
                </p>
                <div className="pt-3 border-t border-gold/25 text-xs text-parchment/75">
                  Masa Bakti Aktif: <strong className="text-gold">{org.active_period}</strong>
                </div>
              </div>
            </div>
          </div>

          <BatikDivider />

          {/* Filosofi 3 Elemen */}
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Nilai Luhur Budaya Jawa
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest">
                Filosofi Semar, Gunungan, dan Joglo
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="rounded-2xl bg-warm-white border border-gold/35 p-7 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  01 · Pamomong
                </span>
                <h3 className="font-serif text-2xl font-semibold text-forest">
                  Semar
                </h3>
                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  {org.philosophy_semar}
                </p>
              </article>

              <article className="rounded-2xl bg-warm-white border border-gold/35 p-7 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  02 · Kayon
                </span>
                <h3 className="font-serif text-2xl font-semibold text-forest">
                  Gunungan
                </h3>
                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  {org.philosophy_gunungan}
                </p>
              </article>

              <article className="rounded-2xl bg-warm-white border border-gold/35 p-7 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  03 · Pendopo
                </span>
                <h3 className="font-serif text-2xl font-semibold text-forest">
                  Joglo
                </h3>
                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  {org.philosophy_joglo}
                </p>
              </article>
            </div>
          </div>

          {/* Visi & Misi */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 rounded-2xl bg-deep-forest text-warm-white p-8 border border-gold/40 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Visi Organisasi
              </span>
              <p className="font-editorial italic text-2xl text-parchment leading-relaxed">
                &ldquo;{org.vision}&rdquo;
              </p>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-warm-white border border-gold/35 p-8 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Misi Karang Taruna SEMAR
              </span>
              <ul className="space-y-4">
                {org.mission.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <CheckCircle2 className="h-5 w-5 text-forest shrink-0 mt-0.5" />
                    <span className="text-base text-charcoal/85 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
