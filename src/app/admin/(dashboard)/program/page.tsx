import React from "react";
import {
  getDepartments,
  getOrganizationProfile,
  getPrograms,
} from "@/lib/services/content";
import { ProgramAdminClient } from "./ProgramAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminProgramPage() {
  const [programs, departments, org] = await Promise.all([
    getPrograms(),
    getDepartments(),
    getOrganizationProfile(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Agenda Aksi Nyata
        </p>
        <h1 className="font-serif text-3xl font-bold text-forest mt-1">
          Kelola Program Kerja
        </h1>
      </div>

      <ProgramAdminClient
        programs={programs}
        departments={departments}
        activePeriod={org.active_period}
      />
    </div>
  );
}
