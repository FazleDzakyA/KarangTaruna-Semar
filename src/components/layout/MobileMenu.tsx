"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronRight, Lock } from "lucide-react";
import { SemarEmblem } from "@/components/heritage/SemarEmblem";
import { cn } from "@/lib/utils";
import type { Department } from "@/types/database";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  departments: Department[];
}

export function MobileMenu({ open, onClose, departments }: MobileMenuProps) {
  const pathname = usePathname();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const primaryLinks = [
    { href: "/", label: "Beranda" },
    { href: "/profil", label: "Profil SEMAR" },
    { href: "/struktur-organisasi", label: "Struktur Organisasi" },
    { href: "/bidang", label: "Daftar Bidang" },
    { href: "/program-kerja", label: "Program Kerja" },
    { href: "/galeri", label: "Dokumentasi & Galeri" },
    { href: "/kalender", label: "Kalender Kegiatan" },
    { href: "/berita", label: "Berita & Pengumuman" },
    { href: "/kontak", label: "Kontak" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-deep-forest/70 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-[86%] max-w-sm bg-deep-forest text-warm-white border-l border-gold/25 flex flex-col lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigasi Mobile Karang Taruna SEMAR"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-gold/20">
              <div className="flex items-center gap-3">
                <SemarEmblem size={38} variant="gold" />
                <div>
                  <p className="font-serif text-lg font-bold tracking-wide text-gold">
                    SEMAR
                  </p>
                  <p className="text-[11px] uppercase tracking-widest text-parchment/75">
                    Mangunsari Asri
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-parchment/80 hover:text-gold hover:bg-forest transition-colors"
                aria-label="Tutup menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6 space-y-1.5">
              {primaryLinks.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                      active
                        ? "bg-forest text-gold border border-gold/30"
                        : "text-parchment/90 hover:bg-forest/70 hover:text-warm-white"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}

              {departments.length > 0 && (
                <div className="pt-4 mt-4 border-t border-gold/15">
                  <p className="px-4 pb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold/80">
                    Tujuh Bidang Organisasi
                  </p>
                  <div className="space-y-1">
                    {departments.map((dept) => (
                      <Link
                        key={dept.id}
                        href={`/bidang/${dept.slug}`}
                        onClick={onClose}
                        className="block px-4 py-2 rounded-lg text-xs text-parchment/80 hover:text-gold hover:bg-forest/50 transition-colors"
                      >
                        {dept.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </nav>

            <div className="p-5 border-t border-gold/20 bg-forest/40">
              <Link
                href="/admin"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl border border-gold/40 text-xs font-semibold uppercase tracking-wider text-gold hover:bg-gold hover:text-deep-forest transition-colors"
              >
                <Lock className="h-3.5 w-3.5" />
                Portal Pengurus (Admin)
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
