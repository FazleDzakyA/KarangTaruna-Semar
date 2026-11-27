import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession, hasRequiredRole } from "@/lib/auth/session";
import { getOrganizationProfile } from "@/lib/services/content";
import { ProfilAdminClient } from "./ProfilAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminProfilPage() {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "admin")) {
    redirect("/admin");
  }

  const org = await getOrganizationProfile();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Identitas Organisasi
        </p>
        <h1 className="font-serif text-3xl font-bold text-forest mt-1">
          Kelola Profil & Filosofi SEMAR
        </h1>
      </div>

      <ProfilAdminClient org={org} />
    </div>
  );
}
