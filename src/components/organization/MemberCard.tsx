"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MemberAssignment } from "@/types/database";

interface MemberCardProps {
  assignment: MemberAssignment;
  variant?: "featured" | "compact";
  className?: string;
}

export function formatWhatsAppHref(raw: string | null | undefined): string | null {
  if (!raw || !raw.trim()) return null;
  const trimmed = raw.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return null;
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}`;
}

export function formatInstagramHref(raw: string | null | undefined): string | null {
  if (!raw || !raw.trim()) return null;
  const trimmed = raw.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  const handle = trimmed.replace(/^@+/, "");
  if (!handle) return null;
  return `https://instagram.com/${handle}`;
}

export function formatTikTokHref(raw: string | null | undefined): string | null {
  if (!raw || !raw.trim()) return null;
  const trimmed = raw.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  const handle = trimmed.replace(/^@+/, "");
  if (!handle) return null;
  return `https://tiktok.com/@${handle}`;
}

export function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.4 1.6 3.1 3.2 4 .6.3 1 .2 1.4-.2l.7-.7c.3-.3.7-.3 1-.1l1.2.8c.3.2.4.7.2 1-.4.8-1.2 1.3-2.1 1.2-2.6-.3-5.6-3.1-6.2-5.7-.2-.9.3-1.7 1.1-2.1.3-.2.8-.1 1 .2l.6 1.2c.1.3.1.7-.2 1l-.4.4" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function TikTokIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export function MemberCard({
  assignment,
  variant = "featured",
  className,
}: MemberCardProps) {
  const [open, setOpen] = useState(false);
  const member = assignment.member;
  const position = assignment.position;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!member || !position) return null;

  const photo = member.photo_url || "/images/placeholders/avatar-semar.svg";
  const waHref = formatWhatsAppHref(member.whatsapp);
  const igHref = formatInstagramHref(member.instagram_url);
  const ttHref = formatTikTokHref(member.tiktok_url);

  return (
    <>
      <article
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Lihat detail profil ${member.full_name}`}
        className={cn(
          "group relative cursor-pointer rounded-2xl bg-warm-white border border-gold/35 overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(24,59,48,0.13)] hover:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold flex flex-col justify-between",
          className
        )}
      >
        <div>
          {/* Top Joglo Accent Line */}
          <div className="h-1.5 w-full bg-gradient-to-r from-deep-forest via-gold to-deep-forest" />

          <div className={cn("p-6", variant === "compact" && "p-5")}>
            <div className="flex items-start gap-4">
              <div className="relative h-18 w-18 sm:h-20 sm:w-20 shrink-0 rounded-xl overflow-hidden border-2 border-gold/45 bg-forest shadow-sm">
                <Image
                  src={photo}
                  alt={member.full_name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0 flex-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] bg-forest/8 text-forest border border-forest/15 mb-2">
                  {position.title}
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-forest leading-snug group-hover:text-deep-forest">
                  {member.full_name}
                </h3>
                {assignment.department && (
                  <p className="text-xs font-medium text-gold mt-0.5">
                    {assignment.department.name}
                  </p>
                )}
              </div>
            </div>

            <p className="mt-4 text-sm text-charcoal/80 leading-relaxed line-clamp-2">
              {member.bio}
            </p>
          </div>
        </div>

        {/* Bottom Interactive Socials & Expand Prompt */}
        <div className="px-6 pb-5 pt-3 border-t border-gold/20 flex items-center justify-between gap-2 text-xs">
          <div
            className="flex items-center gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                title="WhatsApp"
                aria-label={`WhatsApp ${member.full_name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gold/35 bg-parchment/60 text-forest hover:bg-forest hover:text-gold transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            )}
            {igHref && (
              <a
                href={igHref}
                target="_blank"
                rel="noreferrer"
                title="Instagram"
                aria-label={`Instagram ${member.full_name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gold/35 bg-parchment/60 text-forest hover:bg-forest hover:text-gold transition-colors"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            )}
            {ttHref && (
              <a
                href={ttHref}
                target="_blank"
                rel="noreferrer"
                title="TikTok"
                aria-label={`TikTok ${member.full_name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gold/35 bg-parchment/60 text-forest hover:bg-forest hover:text-gold transition-colors"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
            )}
          </div>

          <span className="inline-flex items-center gap-1 font-semibold text-forest group-hover:text-gold transition-colors">
            <span>Detail Profil</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </article>

      {/* Member Detail Modal (Expanded Card) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 bg-deep-forest/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`Profil ${member.full_name}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl bg-warm-white border border-gold/50 shadow-2xl overflow-hidden text-charcoal"
            >
              {/* Heritage Header */}
              <div className="relative bg-gradient-to-br from-deep-forest via-forest to-deep-forest text-warm-white p-6 sm:p-8 border-b border-gold/35">
                <div
                  className="pointer-events-none absolute inset-0 bg-batik-kawung opacity-25"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup profil pengurus"
                  className="absolute top-4 right-4 p-2 rounded-xl text-parchment/80 hover:text-gold hover:bg-deep-forest/70 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-5">
                  <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 rounded-2xl overflow-hidden border-2 border-gold shadow-lg bg-deep-forest">
                    <Image
                      src={photo}
                      alt={member.full_name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="text-center sm:text-left space-y-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-deep-forest/80 border border-gold/40 text-gold text-[11px] font-semibold uppercase tracking-[0.18em]">
                      <Sparkles className="h-3 w-3" />
                      {position.title}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-warm-white">
                      {member.full_name}
                    </h2>
                    {member.nickname && (
                      <p className="font-editorial italic text-gold-soft text-base">
                        Sapaan: {member.nickname}
                      </p>
                    )}
                    <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1 text-xs text-parchment/80">
                      <span>Periode {assignment.period}</span>
                      {assignment.department && (
                        <>
                          <span>·</span>
                          <Link
                            href={`/bidang/${assignment.department.slug}`}
                            onClick={() => setOpen(false)}
                            className="text-gold hover:underline font-medium"
                          >
                            Bidang {assignment.department.name}
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                    Profil & Peran Pengabdian
                  </h3>
                  <p className="text-sm sm:text-base text-charcoal/85 leading-relaxed">
                    {member.bio}
                  </p>
                  {position.description && (
                    <p className="text-xs text-charcoal/65 pt-1 border-t border-gold/15">
                      Tugas Jabatan: {position.description}
                    </p>
                  )}
                </div>

                {/* Social Media Buttons */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                    Kontak & Media Sosial Pengurus
                  </h3>
                  {!waHref && !igHref && !ttHref ? (
                    <p className="text-xs text-charcoal/65">
                      Tautan WhatsApp, Instagram, atau TikTok belum ditambahkan oleh admin.
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-2.5">
                      {waHref && (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-forest text-gold text-xs font-semibold hover:bg-deep-forest transition-colors"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          <span>WhatsApp</span>
                        </a>
                      )}
                      {igHref && (
                        <a
                          href={igHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gold/45 bg-parchment/60 text-forest text-xs font-semibold hover:bg-forest hover:text-gold transition-colors"
                        >
                          <InstagramIcon className="h-4 w-4" />
                          <span>Instagram</span>
                        </a>
                      )}
                      {ttHref && (
                        <a
                          href={ttHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gold/45 bg-parchment/60 text-forest text-xs font-semibold hover:bg-forest hover:text-gold transition-colors"
                        >
                          <TikTokIcon className="h-4 w-4" />
                          <span>TikTok</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
