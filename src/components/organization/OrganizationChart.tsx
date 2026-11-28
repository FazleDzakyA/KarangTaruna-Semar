"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BatikDivider } from "@/components/heritage/BatikDivider";
import {
  formatInstagramHref,
  formatTikTokHref,
  formatWhatsAppHref,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/organization/MemberCard";
import { cn } from "@/lib/utils";
import type { MemberAssignment, Position } from "@/types/database";

interface OrganizationChartProps {
  positions: Position[];
  assignments: MemberAssignment[];
}

export function OrganizationChart({
  positions,
  assignments,
}: OrganizationChartProps) {
  const assignmentByPosition = new Map<string, MemberAssignment[]>();
  for (const asg of assignments) {
    const arr = assignmentByPosition.get(asg.position_id) ?? [];
    arr.push(asg);
    assignmentByPosition.set(asg.position_id, arr);
  }

  const pengurusInti = positions.filter((p) => p.category === "pengurus_inti");
  const bidangPositions = positions.filter((p) => p.category === "bidang");

  const ketua = pengurusInti.find((p) => !p.parent_position_id) ?? pengurusInti[0];
  const intiLainnya = pengurusInti.filter((p) => p.id !== ketua?.id);

  const renderPendopoNode = (pos: Position, isApex = false) => {
    const holders = assignmentByPosition.get(pos.id) ?? [];
    const primary = holders[0];
    const member = primary?.member;
    const photo = member?.photo_url || "/images/placeholders/avatar-semar.svg";
    const waHref = formatWhatsAppHref(member?.whatsapp);
    const igHref = formatInstagramHref(member?.instagram_url);
    const ttHref = formatTikTokHref(member?.tiktok_url);

    return (
      <div
        key={pos.id}
        className={cn(
          "relative h-full rounded-2xl border p-5 transition-all duration-300 flex flex-col justify-between",
          isApex
            ? "bg-gradient-to-br from-deep-forest via-forest to-deep-forest text-warm-white border-gold/70 shadow-[0_18px_40px_rgba(16,42,34,0.22)]"
            : "bg-warm-white text-charcoal border-gold/40 hover:border-gold hover:shadow-md"
        )}
      >
        {/* Javanese Corner Brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-gold/70 rounded-tl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-gold/70 rounded-tr"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-gold/70 rounded-bl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-gold/70 rounded-br"
        />

        <div className="flex items-start gap-3.5">
          <div className="relative h-14 w-14 shrink-0 rounded-xl overflow-hidden border border-gold/50 bg-deep-forest">
            <Image
              src={photo}
              alt={member?.full_name ?? pos.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p
              className={cn(
                "text-[10px] font-semibold uppercase tracking-[0.2em]",
                isApex ? "text-gold" : "text-forest/75"
              )}
            >
              {pos.title}
            </p>
            <p
              className={cn(
                "font-serif text-lg font-semibold leading-snug mt-0.5",
                isApex ? "text-warm-white" : "text-forest"
              )}
            >
              {member?.full_name ?? "Belum Terisi"}
            </p>
            {primary?.department && (
              <Link
                href={`/bidang/${primary.department.slug}`}
                className="inline-block mt-1 text-xs font-semibold text-gold hover:underline"
              >
                Bidang {primary.department.name} →
              </Link>
            )}
            {holders.length > 1 && (
              <p className="mt-1 text-[11px] opacity-75">
                +{holders.length - 1} anggota lainnya
              </p>
            )}
          </div>
        </div>

        {(waHref || igHref || ttHref) && (
          <div
            className={cn(
              "mt-3.5 pt-3 border-t flex items-center gap-2",
              isApex ? "border-gold/25" : "border-gold/20"
            )}
          >
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${member?.full_name ?? pos.title}`}
                className={cn(
                  "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors",
                  isApex
                    ? "bg-deep-forest/80 text-gold hover:bg-gold hover:text-deep-forest"
                    : "bg-parchment text-forest hover:bg-forest hover:text-gold"
                )}
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>WA</span>
              </a>
            )}
            {igHref && (
              <a
                href={igHref}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram ${member?.full_name ?? pos.title}`}
                className={cn(
                  "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors",
                  isApex
                    ? "bg-deep-forest/80 text-gold hover:bg-gold hover:text-deep-forest"
                    : "bg-parchment text-forest hover:bg-forest hover:text-gold"
                )}
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>IG</span>
              </a>
            )}
            {ttHref && (
              <a
                href={ttHref}
                target="_blank"
                rel="noreferrer"
                aria-label={`TikTok ${member?.full_name ?? pos.title}`}
                className={cn(
                  "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors",
                  isApex
                    ? "bg-deep-forest/80 text-gold hover:bg-gold hover:text-deep-forest"
                    : "bg-parchment text-forest hover:bg-forest hover:text-gold"
                )}
              >
                <TikTokIcon className="h-3.5 w-3.5" />
                <span>TikTok</span>
              </a>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="relative rounded-3xl bg-warm-white/60 bg-batik-kawung border border-gold/35 p-6 sm:p-10 shadow-sm">
      {/* Joglo Mustaka Roof Crest */}
      <div className="flex flex-col items-center mb-6" aria-hidden="true">
        <svg width="240" height="38" viewBox="0 0 240 38" fill="none">
          <path
            d="M120 4L154 20L228 34H12L86 20L120 4Z"
            fill="#183B30"
            fillOpacity="0.08"
            stroke="#C5A46D"
            strokeWidth="1.4"
          />
          <circle cx="120" cy="4" r="3" fill="#C5A46D" />
        </svg>
        <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-forest/70 mt-1">
          Pendopo Kepengurusan SEMAR
        </span>
      </div>

      {/* Tier 1: Ketua (Mustaka) */}
      {ketua && (
        <div className="max-w-md mx-auto">
          {renderPendopoNode(ketua, true)}
        </div>
      )}

      {/* Soko Guru Vertical + Horizontal Connector Beam */}
      {intiLainnya.length > 0 && (
        <>
          <div className="hidden md:flex flex-col items-center" aria-hidden="true">
            <div className="w-px h-7 bg-gold/65" />
            <div className="w-2/3 h-px bg-gold/55" />
            <div className="w-2/3 grid grid-cols-3">
              <div className="flex justify-start">
                <div className="w-px h-6 bg-gold/55" />
              </div>
              <div className="flex justify-center">
                <div className="w-px h-6 bg-gold/55" />
              </div>
              <div className="flex justify-end">
                <div className="w-px h-6 bg-gold/55" />
              </div>
            </div>
          </div>

          {/* Tier 2: Wakil Ketua, Sekretaris, Bendahara */}
          <div className="mt-4 md:mt-0 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {intiLainnya.map((pos) => renderPendopoNode(pos))}
          </div>
        </>
      )}

      {/* Joglo Lintel Beam */}
      {bidangPositions.length > 0 && (
        <>
          <div className="my-8 space-y-2">
            <BatikDivider variant="gold" />
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-forest/75">
              Garis Koordinasi {bidangPositions.length} Bidang Organisasi
            </p>
          </div>

          {/* Tier 3: Bidang Organisasi */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
            {bidangPositions.map((pos, idx) => {
              const desktopSpan =
                bidangPositions.length === 7 && idx >= 4
                  ? "lg:col-span-4"
                  : bidangPositions.length === 7
                  ? "lg:col-span-3"
                  : bidangPositions.length % 4 === 0
                  ? "lg:col-span-3"
                  : "lg:col-span-4";

              return (
                <div key={pos.id} className={desktopSpan}>
                  {renderPendopoNode(pos)}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
