import React from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/heritage/SectionHeading";
import {
  FadeInSection,
  StaggerGrid,
  StaggerItem,
} from "@/components/heritage/MotionWrappers";
import type { OrganizationProfile } from "@/types/database";

export function PhilosophySection({ org }: { org: OrganizationProfile }) {
  const pillars = [
    {
      number: "01",
      title: "Semar",
      subtitle: "Kebijaksanaan dan Pengayoman",
      body: org.philosophy_semar,
      visual: (
        <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-gold shadow-md bg-parchment">
          <Image
            src="/images/heritage/semar-wayang.jpg"
            alt="Wayang Kulit Semar"
            fill
            className="object-cover"
          />
        </div>
      ),
    },
    {
      number: "02",
      title: "Gunungan",
      subtitle: "Perjalanan dan Kehidupan",
      body: org.philosophy_gunungan,
      visual: (
        <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-gold shadow-md bg-warm-white">
          <Image
            src="/images/heritage/gunungan-wayang.jpg"
            alt="Gunungan Wayang Jawa"
            fill
            className="object-contain p-1"
          />
        </div>
      ),
    },
    {
      number: "03",
      title: "Joglo",
      subtitle: "Kebersamaan dan Ruang Masyarakat",
      body: org.philosophy_joglo,
      visual: (
        <div className="h-16 w-16 rounded-full bg-deep-forest border-2 border-gold shadow-md flex items-center justify-center">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M14 9L18 6L22 9L29 18L32 20H4L7 18L14 9Z"
              stroke="#C5A46D"
              strokeWidth="1.5"
              fill="#183B30"
            />
            <path
              d="M9 20V29M15 20V29M21 20V29M27 20V29M6 29H30"
              stroke="#C5A46D"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ),
    },
  ];

  return (
    <section className="relative py-14 sm:py-20 lg:py-24 bg-parchment bg-batik-kawung">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeading
            eyebrow="Filosofi Identitas"
            title="Akar Budaya dalam Gerak Pemuda."
            description="Tiga simbol tradisi Jawa yang menjadi landasan nilai, etika kepemimpinan, dan ruang kolaborasi Karang Taruna SEMAR."
            align="center"
          />
        </FadeInSection>

        <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar) => (
            <StaggerItem key={pillar.title}>
              <article className="h-full rounded-2xl bg-warm-white border border-gold/35 p-7 sm:p-8 shadow-sm hover:border-gold hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    {pillar.visual}
                    <span className="font-serif text-3xl font-bold text-gold/35">
                      {pillar.number}
                    </span>
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold mb-1.5">
                    {pillar.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-forest mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
                    {pillar.body}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gold/20 flex items-center gap-2 text-xs font-editorial italic text-forest/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  <span>Identitas Javanese Heritage Editorial</span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
