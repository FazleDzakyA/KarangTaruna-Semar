import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/heritage/SectionHeading";
import { BatikDivider } from "@/components/heritage/BatikDivider";
import { FadeInSection } from "@/components/heritage/MotionWrappers";
import type { OrganizationProfile } from "@/types/database";

export function AboutSection({ org }: { org: OrganizationProfile }) {
  return (
    <section className="relative py-14 sm:py-20 lg:py-28 bg-parchment">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow="Tentang SEMAR"
                title="Mengenal SEMAR Lebih Dekat."
              />

              <p className="editorial-dropcap text-base sm:text-lg text-charcoal/85 leading-relaxed">
                {org.description}
              </p>

              <div className="rounded-2xl bg-warm-white/80 border border-gold/30 p-6 space-y-3">
                <h3 className="font-serif text-xl font-semibold text-forest">
                  Jejak Sejarah & Semangat Nama SEMAR
                </h3>
                <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                  {org.history}
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/profil"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-forest text-gold font-semibold text-sm hover:bg-deep-forest transition-colors"
                >
                  <span>Selengkapnya tentang Profil SEMAR</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Joglo-framed Visi & Misi Card */}
            <div className="lg:col-span-5">
              <div className="joglo-frame rounded-2xl bg-forest text-warm-white p-7 sm:p-9 border border-gold/40 shadow-xl space-y-7">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Arah Gerak Organisasi
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-warm-white mt-1.5">
                    Visi & Misi
                  </h3>
                </div>

                <div className="rounded-xl bg-deep-forest/70 border border-gold/25 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold mb-2">
                    Visi
                  </p>
                  <p className="font-editorial italic text-lg sm:text-xl text-parchment leading-relaxed">
                    &ldquo;{org.vision}&rdquo;
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                    Misi Utama
                  </p>
                  <ul className="space-y-3">
                    {org.mission.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-parchment/85 leading-relaxed">
                        <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <BatikDivider variant="gold" />
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
