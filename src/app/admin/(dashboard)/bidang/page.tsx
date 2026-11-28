import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession, hasRequiredRole } from "@/lib/auth/session";
import { getDepartments } from "@/lib/services/content";
import { BidangAdminClient } from "./BidangAdminClient";

export const dynamic = "force-dynamic";

export default async function AdminBidangPage() {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "admin")) {
    redirect("/admin");
  }

  const departments = await getDepartments(true);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Pilar Fungsional
        </p>
        <h1 className="font-serif text-3xl font-bold text-forest mt-1">
          Kelola Bidang Organisasi
        </h1>
      </div>

      <BidangAdminClient departments={departments} />
    </div>
  );
}
