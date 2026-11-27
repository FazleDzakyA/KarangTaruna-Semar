"use client";

import React, { useMemo, useState } from "react";
import { ProgramCard } from "@/components/content/ProgramCard";
import { cn } from "@/lib/utils";
import type { Department, Program } from "@/types/database";

interface ProgramFilterListProps {
  programs: Program[];
  departments: Department[];
}

export function ProgramFilterList({
  programs,
  departments,
}: ProgramFilterListProps) {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [deptFilter, setDeptFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return programs.filter((p) => {
      const statusOk = statusFilter === "all" || p.status === statusFilter;
      const deptOk = deptFilter === "all" || p.department_id === deptFilter;
      return statusOk && deptOk;
    });
  }, [programs, statusFilter, deptFilter]);

  const statuses = [
    { value: "all", label: "Semua Status" },
    { value: "direncanakan", label: "Direncanakan" },
    { value: "sedang_berjalan", label: "Sedang Berjalan" },
    { value: "selesai", label: "Selesai" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {statuses.map((st) => (
            <button
              key={st.value}
              type="button"
              onClick={() => setStatusFilter(st.value)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-semibold border transition-all",
                statusFilter === st.value
                  ? "bg-forest text-gold border-forest"
                  : "bg-warm-white text-charcoal/80 border-gold/35 hover:border-gold"
              )}
            >
              {st.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="program-dept-filter"
            className="text-xs font-semibold uppercase tracking-wider text-forest/75"
          >
            Bidang:
          </label>
          <select
            id="program-dept-filter"
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="rounded-xl bg-warm-white border border-gold/40 px-3.5 py-2 text-xs font-semibold text-forest focus:outline-none focus:border-forest"
          >
            <option value="all">Semua Bidang</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-warm-white border border-gold/30 p-12 text-center">
          <p className="font-serif text-xl text-forest">
            Belum ada program kerja untuk filter ini
          </p>
          <p className="text-sm text-charcoal/70 mt-1">
            Silakan pilih status atau bidang lain.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      )}
    </div>
  );
}
