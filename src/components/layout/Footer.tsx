import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Lock } from "lucide-react";
import { SemarEmblem } from "@/components/heritage/SemarEmblem";
import type { OrganizationProfile, Department } from "@/types/database";

interface FooterProps {
  org: OrganizationProfile;
  departments: Department[];
}

export function Footer({ org, departments }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-deep-forest text-parchment border-t border-gold/25 overflow-hidden">
      {/* Subtle Batik Pattern Overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-batik-kawung opacity-25"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gold/20">
          {/* Column 1: Brand & Slogan */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <SemarEmblem size={52} variant="gold" />
              <div>
                <p className="font-serif text-2xl font-bold tracking-wider text-warm-white">
                  {org.name}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-gold">
                  {org.region_name}
                </p>
              </div>
            </div>

            <p className="font-editorial italic text-xl text-gold-soft leading-relaxed">
              &ldquo;{org.slogan}&rdquo;
            </p>

            <p className="text-sm text-parchment/75 leading-relaxed">
              Portal resmi organisasi kepemudaan {org.region_name} — merawat nilai luhur budaya Jawa dalam aksi nyata pengabdian masyarakat.
            </p>

            <div className="flex items-center gap-3 pt-1">
              {org.instagram_url && (
                <a
                  href={org.instagram_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram Karang Taruna SEMAR"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gold/30 text-gold hover:bg-gold hover:text-deep-forest transition-colors"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              )}
              {org.youtube_url && (
                <a
                  href={org.youtube_url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube Karang Taruna SEMAR"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gold/30 text-gold hover:bg-gold hover:text-deep-forest transition-colors"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3v6Z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Navigasi Publik */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-sm text-parchment/80">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/profil" className="hover:text-gold transition-colors">
                  Profil SEMAR
                </Link>
              </li>
              <li>
                <Link
                  href="/struktur-organisasi"
                  className="hover:text-gold transition-colors"
                >
                  Struktur Organisasi
                </Link>
              </li>
              <li>
                <Link
                  href="/program-kerja"
                  className="hover:text-gold transition-colors"
                >
                  Program Kerja
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="hover:text-gold transition-colors">
                  Dokumentasi & Galeri
                </Link>
              </li>
              <li>
                <Link href="/berita" className="hover:text-gold transition-colors">
                  Berita & Pengumuman
                </Link>
              </li>
              <li>
                <Link href="/kalender" className="hover:text-gold transition-colors">
                  Kalender Kegiatan
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Bidang Organisasi */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Bidang
            </h3>
            <ul className="space-y-2.5 text-sm text-parchment/80">
              {departments.map((dept) => (
                <li key={dept.id}>
                  <Link
                    href={`/bidang/${dept.slug}`}
                    className="hover:text-gold transition-colors"
                  >
                    {dept.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Kontak & Wilayah */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Sekretariat & Wilayah
            </h3>
            <div className="space-y-3 text-sm text-parchment/80">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" />
                <span>{org.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold shrink-0" />
                <a
                  href={`mailto:${org.email}`}
                  className="hover:text-gold transition-colors break-all"
                >
                  {org.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <span>{org.phone}</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gold/30 text-xs font-medium text-gold/90 hover:bg-forest hover:text-gold transition-colors"
              >
                <Lock className="h-3.5 w-3.5" />
                Dashboard Pengurus
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-parchment/65">
          <p>
            © {year} {org.name} — {org.region_name}. Seluruh hak cipta dilindungi.
          </p>
          <p className="text-center sm:text-right">
            Periode Aktif {org.active_period} · Konsep Javanese Heritage Editorial
          </p>
        </div>
      </div>
    </footer>
  );
}
