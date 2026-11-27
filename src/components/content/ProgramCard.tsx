import React from "react";
import { Calendar, MapPin } from "lucide-react";
import { cn, formatTanggalIndonesia } from "@/lib/utils";
import { PROGRAM_STATUS_LABELS } from "@/lib/data/placeholder";
import type { Program } from "@/types/database";

export function ProgramStatusBadge({ status }: { status: Program["status"] }) {
  const styles: Record<Program["status"], string> = {
    direncanakan: "bg-parchment text-forest border-gold/45",
    sedang_berjalan: "bg-forest text-gold border-forest",
    selesai: "bg-sage/25 text-deep-forest border-sage",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide border",
        styles[status]
      )}
    >
      {PROGRAM_STATUS_LABELS[status]}
    </span>
  );
}

export function ProgramCard({ program }: { program: Program }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl bg-warm-white border border-gold/30 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_16px_36px_rgba(24,59,48,0.08)]">
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
            {program.department?.name ?? "Bidang Organisasi"}
          </span>
          <ProgramStatusBadge status={program.status} />
        </div>

        <h3 className="font-serif text-xl font-semibold text-forest leading-snug mb-3">
          {program.title}
        </h3>

        <p className="text-sm text-charcoal/80 leading-relaxed">
          {program.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-gold/20 space-y-2 text-xs text-charcoal/70">
        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 text-gold shrink-0" />
          <span>{formatTanggalIndonesia(program.target_date)}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-gold shrink-0" />
          <span>{program.location}</span>
        </div>
      </div>
    </article>
  );
}
