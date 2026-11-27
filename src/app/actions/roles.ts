"use server";

import { revalidatePath } from "next/cache";
import { getAdminSession, hasRequiredRole } from "@/lib/auth/session";
import { getDemoProfiles } from "@/lib/services/roles";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { AdminRole } from "@/types/database";
import type { ActionResult } from "@/app/actions/admin";

export async function updateStaffRoleAction(
  profileId: string,
  role: AdminRole,
  isActive: boolean
): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "super_admin")) {
    return {
      ok: false,
      error: "Hanya Super Admin yang dapat mengelola peran pengguna.",
    };
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase
        .from("profiles")
        .update({ role, is_active: isActive })
        .eq("id", profileId);
      if (error) return { ok: false, error: error.message };
    }
  } else {
    const list = getDemoProfiles();
    const target = list.find((p) => p.id === profileId);
    if (target) {
      target.role = role;
      target.is_active = isActive;
      target.updated_at = new Date().toISOString();
    }
  }

  revalidatePath("/admin/pengaturan");
  return { ok: true, message: "Hak akses pengurus berhasil diperbarui." };
}
