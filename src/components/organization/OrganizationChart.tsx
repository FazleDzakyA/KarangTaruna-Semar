import React from "react";
import Link from "next/link";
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

  const renderNode = (pos: Position, highlight = false) => {
    const holders = assignmentByPosition.get(pos.id) ?? [];
    const primary = holders[0];

    return (
      <div
        key={pos.id}
        className={cn(
          "rounded-2xl border p-4 text-left transition-all",
          highlight
            ? "bg-forest text-warm-white border-gold/60 shadow-lg"
            : "bg-warm-white text-charcoal border-gold/35 hover:border-gold"
        )}
      >
        <p
          className={cn(
            "text-[11px] font-semibold uppercase tracking-[0.18em]",
            highlight ? "text-gold" : "text-forest/75"
          )}
        >
          {pos.title}
        </p>
        <p
          className={cn(
            "font-serif text-lg font-semibold mt-1",
            highlight ? "text-warm-white" : "text-forest"
          )}
        >
          {primary?.member?.full_name ?? "Belum Terisi"}
        </p>
        {primary?.department && (
          <Link
            href={`/bidang/${primary.department.slug}`}
            className="inline-block mt-1.5 text-xs font-medium text-gold hover:underline"
          >
            {primary.department.name} →
          </Link>
        )}
        {holders.length > 1 && (
          <p className="mt-1 text-xs opacity-75">
            +{holders.length - 1} anggota lainnya
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Tier 1: Ketua */}
      {ketua && (
        <div className="max-w-md mx-auto">
          {renderNode(ketua, true)}
        </div>
      )}

      {/* Connector Line */}
      <div className="hidden md:flex justify-center" aria-hidden="true">
        <div className="w-px h-8 bg-gold/50" />
      </div>

      {/* Tier 2: Wakil Ketua, Sekretaris, Bendahara */}
      {intiLainnya.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {intiLainnya.map((pos) => renderNode(pos))}
        </div>
      )}

      {/* Connector Divider */}
      <div className="flex items-center gap-4 py-2" aria-hidden="true">
        <div className="h-px flex-1 bg-gold/35" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest/70">
          Garis Koordinasi Enam Bidang
        </span>
        <div className="h-px flex-1 bg-gold/35" />
      </div>

      {/* Tier 3: 6 Bidang Organisasi */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {bidangPositions.map((pos) => renderNode(pos))}
      </div>
    </div>
  );
}
