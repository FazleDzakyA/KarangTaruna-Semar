import React from "react";
import { SectionHeading } from "@/components/heritage/SectionHeading";
import { SemarEmblem } from "@/components/heritage/SemarEmblem";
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
      icon: <SemarEmblem size={54} variant="gold" />,
    },
    {
      number: "02",
      title: "Gunungan",
      subtitle: "Perjalanan dan Kehidupan",
      body: org.philosophy_gunungan,
      icon: (
        <div className="h-[54px] w-[54px] rounded-full bg-deep-forest border border-gold/50 flex items-center justify-center">
          <svg
            width="30"
            height="36"
            viewBox="0 0 30 36"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M15 2C18 8 24 14 26 23C27 28 24 31 21 32H9C6 31 3 28 4 23C6 14 12 8 15 2Z"
              stroke="#C5A46D"
              strokeWidth="1.6"
              fill="#183B30"
            />
            <path
              d="M15 7V31M10 24Q15 17 20 24"
              stroke="#C5A46D"
              strokeWidth="1.2"
            />
          </svg>
        </div>
      ),
    },
    {
      number: "03",
      title: "Joglo",
      subtitle: "Kebersamaan dan Ruang Masyarakat",
      body: org.philosophy_joglo,
      icon: (
        <div className="h-[54px] w-[54px] rounded-full bg-deep-forest border border-gold/50 flex items-center justify-center">
          <svg
            width="34"
            height="34"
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
                    {pillar.icon}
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
