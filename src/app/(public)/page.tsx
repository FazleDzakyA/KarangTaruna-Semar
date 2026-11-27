import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { OrganizationSection } from "@/components/home/OrganizationSection";
import { DivisionSection } from "@/components/home/DivisionSection";
import { ProgramSection } from "@/components/home/ProgramSection";
import { GallerySection } from "@/components/home/GallerySection";
import { NewsSection } from "@/components/home/NewsSection";
import { CalendarSection } from "@/components/home/CalendarSection";
import {
  getOrganizationProfile,
  getOrganizationStructure,
  getPrograms,
  getGalleries,
  getNews,
  getEvents,
} from "@/lib/services/content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [org, structure, programs, galleries, news, events] = await Promise.all([
    getOrganizationProfile(),
    getOrganizationStructure(),
    getPrograms(),
    getGalleries(),
    getNews(),
    getEvents(),
  ]);

  return (
    <>
      <HeroSection org={org} />
      <AboutSection org={org} />
      <PhilosophySection org={org} />
      <OrganizationSection
        assignments={structure.assignments}
        activePeriod={org.active_period}
      />
      <DivisionSection departments={structure.departments} />
      <ProgramSection programs={programs} />
      <GallerySection galleries={galleries} />
      <NewsSection news={news} />
      <CalendarSection events={events} />
    </>
  );
}
