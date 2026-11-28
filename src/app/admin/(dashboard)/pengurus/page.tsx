import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession, hasRequiredRole } from "@/lib/auth/session";
import {
  getOrganizationProfile,
  getOrganizationStructure,
} from "@/lib/services/content";
import { PengurusAdminClient } from "./PengurusAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminPengurusPage() {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "admin")) {
    redirect("/admin");
  }

  const [org, structure] = await Promise.all([
    getOrganizationProfile(),
    getOrganizationStructure(true),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Manajemen SDM & Struktur
        </p>
        <h1 className="font-serif text-3xl font-bold text-forest mt-1">
          Kelola Pengurus & Struktur Jabatan
        </h1>
      </div>

      <PengurusAdminClient
        assignments={structure.assignments}
        positions={structure.positions}
        departments={structure.departments}
        activePeriod={org.active_period}
      />
    </div>
  );
}
