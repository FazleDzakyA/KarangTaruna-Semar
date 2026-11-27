import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession, hasRequiredRole } from "@/lib/auth/session";
import { listStaffProfiles } from "@/lib/services/roles";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { PengaturanAdminClient } from "./PengaturanAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminPengaturanPage() {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "super_admin")) {
    redirect("/admin");
  }

  const profiles = await listStaffProfiles();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Kendali Sistem
        </p>
        <h1 className="font-serif text-3xl font-bold text-forest mt-1">
          Pengaturan & Manajemen Peran
        </h1>
      </div>

      <PengaturanAdminClient
        profiles={profiles}
        supabaseReady={isSupabaseConfigured()}
      />
    </div>
  );
}
