"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu } from "lucide-react";
import { SemarEmblem } from "@/components/heritage/SemarEmblem";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";
import type { Department } from "@/types/database";

interface NavbarProps {
  departments: Department[];
}

export function Navbar({ departments }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"organisasi" | "kegiatan" | null>(
    null
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const solidNav = !isHome || scrolled;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-40 transition-all duration-300",
          solidNav
            ? "bg-forest/95 backdrop-blur-md border-b border-gold/25 shadow-[0_8px_30px_rgba(16,42,34,0.18)]"
            : "bg-gradient-to-b from-deep-forest/85 via-deep-forest/45 to-transparent border-b border-transparent"
        )}
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between gap-4">
            {/* Brand Identity: Logo Semar + SEMAR + Karang Taruna Mangunsari Asri */}
            <Link
              href="/"
              className="group flex items-center gap-3.5 focus:outline-none"
            >
              <SemarEmblem
                size={46}
                variant="gold"
                className="transition-transform duration-300 group-hover:scale-105"
              />
              <div className="leading-tight">
                <span className="block font-serif text-xl sm:text-2xl font-bold tracking-[0.08em] text-warm-white group-hover:text-gold transition-colors">
                  SEMAR
                </span>
                <span className="block text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-gold-soft/90">
                  Karang Taruna Mangunsari Asri
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Navigasi Utama"
              className="hidden lg:flex items-center gap-1"
            >
              <Link
                href="/"
                className={cn(
                  "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive("/")
                    ? "text-gold"
                    : "text-warm-white/90 hover:text-gold"
                )}
              >
                Beranda
              </Link>

              <Link
                href="/profil"
                className={cn(
                  "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive("/profil")
                    ? "text-gold"
                    : "text-warm-white/90 hover:text-gold"
                )}
              >
                Profil
              </Link>

              {/* Dropdown: Organisasi */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown("organisasi")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "organisasi" ? null : "organisasi"
                    )
                  }
                  aria-expanded={openDropdown === "organisasi"}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive("/struktur-organisasi") || isActive("/bidang")
                      ? "text-gold"
                      : "text-warm-white/90 hover:text-gold"
                  )}
                >
                  <span>Organisasi</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      openDropdown === "organisasi" && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === "organisasi" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full pt-2 w-72"
                    >
                      <div className="rounded-xl bg-deep-forest border border-gold/30 shadow-2xl p-2 text-warm-white">
                        <Link
                          href="/struktur-organisasi"
                          onClick={() => setOpenDropdown(null)}
                          className="block px-3.5 py-2.5 rounded-lg hover:bg-forest transition-colors"
                        >
                          <p className="text-sm font-semibold text-gold">
                            Struktur Organisasi
                          </p>
                          <p className="text-xs text-parchment/75">
                            Pengurus inti & bagan koordinasi
                          </p>
                        </Link>
                        <Link
                          href="/bidang"
                          onClick={() => setOpenDropdown(null)}
                          className="block px-3.5 py-2.5 rounded-lg hover:bg-forest transition-colors"
                        >
                          <p className="text-sm font-semibold text-warm-white">
                            Daftar Bidang
                          </p>
                          <p className="text-xs text-parchment/75">
                            Tujuh pilar gerak pemuda SEMAR
                          </p>
                        </Link>
                        <div className="my-1.5 border-t border-gold/15" />
                        <p className="px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold/75">
                          Bidang Organisasi
                        </p>
                        <div className="space-y-0.5">
                          {departments.map((dept) => (
                            <Link
                              key={dept.id}
                              href={`/bidang/${dept.slug}`}
                              onClick={() => setOpenDropdown(null)}
                              className="block px-3.5 py-1.5 rounded-md text-xs text-parchment/85 hover:text-gold hover:bg-forest/70 transition-colors"
                            >
                              {dept.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/program-kerja"
                className={cn(
                  "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive("/program-kerja")
                    ? "text-gold"
                    : "text-warm-white/90 hover:text-gold"
                )}
              >
                Program Kerja
              </Link>

              {/* Dropdown: Kegiatan */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown("kegiatan")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === "kegiatan" ? null : "kegiatan"
                    )
                  }
                  aria-expanded={openDropdown === "kegiatan"}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive("/kalender") || isActive("/galeri")
                      ? "text-gold"
                      : "text-warm-white/90 hover:text-gold"
                  )}
                >
                  <span>Kegiatan</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      openDropdown === "kegiatan" && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {openDropdown === "kegiatan" && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full pt-2 w-64"
                    >
                      <div className="rounded-xl bg-deep-forest border border-gold/30 shadow-2xl p-2 text-warm-white">
                        <Link
                          href="/kalender"
                          onClick={() => setOpenDropdown(null)}
                          className="block px-3.5 py-2.5 rounded-lg hover:bg-forest transition-colors"
                        >
                          <p className="text-sm font-semibold text-gold">
                            Kalender Kegiatan
                          </p>
                          <p className="text-xs text-parchment/75">
                            Agenda bulanan & jadwal terdekat
                          </p>
                        </Link>
                        <Link
                          href="/galeri"
                          onClick={() => setOpenDropdown(null)}
                          className="block px-3.5 py-2.5 rounded-lg hover:bg-forest transition-colors"
                        >
                          <p className="text-sm font-semibold text-warm-white">
                            Dokumentasi & Galeri
                          </p>
                          <p className="text-xs text-parchment/75">
                            Arsip visual cerita kegiatan
                          </p>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/berita"
                className={cn(
                  "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive("/berita")
                    ? "text-gold"
                    : "text-warm-white/90 hover:text-gold"
                )}
              >
                Berita
              </Link>

              <Link
                href="/kontak"
                className={cn(
                  "ml-1 px-4 py-2 rounded-xl text-sm font-semibold border transition-all",
                  isActive("/kontak")
                    ? "bg-gold text-deep-forest border-gold"
                    : "border-gold/50 text-gold hover:bg-gold hover:text-deep-forest"
                )}
              >
                Kontak
              </Link>
            </nav>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl border border-gold/35 text-warm-white hover:bg-forest/80 hover:text-gold transition-colors"
              aria-label="Buka menu navigasi"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        departments={departments}
      />
    </>
  );
}
