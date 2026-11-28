import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { BackgroundAudio } from "@/components/layout/BackgroundAudio";
import { ScrollProgressBar } from "@/components/heritage/ScrollProgressBar";
import { getDepartments, getOrganizationProfile } from "@/lib/services/content";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [org, departments] = await Promise.all([
    getOrganizationProfile(),
    getDepartments(),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-parchment text-charcoal">
      <ScrollProgressBar />
      <Navbar departments={departments} />
      <main className="flex-1">{children}</main>
      <Footer org={org} departments={departments} />
      <BackToTop />
      <BackgroundAudio src="/audio/backsound.mp3" />
    </div>
  );
}
