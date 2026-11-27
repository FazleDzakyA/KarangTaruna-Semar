import React from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";
import { ContactForm } from "@/components/content/ContactForm";
import { getOrganizationProfile } from "@/lib/services/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi sekretariat resmi Karang Taruna SEMAR Kelurahan Mangunsari Asri.",
};

export default async function KontakPage() {
  const org = await getOrganizationProfile();

  return (
    <>
      <PageBanner
        eyebrow="Pendopo Komunikasi"
        title="Hubungi Karang Taruna SEMAR"
        description="Kami terbuka untuk aspirasi warga, kolaborasi lintas komunitas, serta partisipasi pemuda di Kelurahan Mangunsari Asri."
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Kontak" },
        ]}
      />

      <section className="py-14 sm:py-20 bg-parchment">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-forest text-warm-white border border-gold/40 p-7 sm:p-8 space-y-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Informasi Resmi
                  </span>
                  <h2 className="font-serif text-2xl font-semibold mt-1">
                    Sekretariat {org.name}
                  </h2>
                </div>

                <div className="space-y-4 text-sm text-parchment/85">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-warm-white">Alamat</p>
                      <p>{org.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-warm-white">Email</p>
                      <a
                        href={`mailto:${org.email}`}
                        className="hover:text-gold transition-colors"
                      >
                        {org.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-warm-white">
                        Telepon / WhatsApp
                      </p>
                      <p>{org.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-warm-white">
                        Jam Pelayanan Sekretariat
                      </p>
                      <p>Senin – Sabtu · 16.00 – 21.00 WIB (Sesuai Agenda)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
