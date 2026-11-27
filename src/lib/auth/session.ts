import { cookies } from "next/headers";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { AdminRole } from "@/types/database";

export interface AdminSession {
  userId: string;
  email: string;
  fullName: string;
  role: AdminRole;
  isDemoMode: boolean;
}

export const DEMO_SESSION_COOKIE = "semar_demo_session";

const ROLE_WEIGHT: Record<AdminRole, number> = {
  editor: 1,
  admin: 2,
  super_admin: 3,
};

export function hasRequiredRole(
  userRole: AdminRole,
  requiredRole: AdminRole
): boolean {
  return ROLE_WEIGHT[userRole] >= ROLE_WEIGHT[requiredRole];
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return null;

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: profile } = await supabase
      .from("profiles")
      .select("id, full_name, email, role, is_active")
      .eq("id", user.id)
      .maybeSingle();

    if (!profile || !profile.is_active) return null;

    return {
      userId: profile.id,
      email: profile.email,
      fullName: profile.full_name,
      role: profile.role as AdminRole,
      isDemoMode: false,
    };
  }

  // Local Demo Mode (only active when Supabase env vars are not configured)
  const cookieStore = await cookies();
  const demoCookie = cookieStore.get(DEMO_SESSION_COOKIE)?.value;
  if (!demoCookie) return null;

  try {
    const parsed = JSON.parse(demoCookie) as {
      fullName?: string;
      email?: string;
      role?: AdminRole;
    };
    const role: AdminRole =
      parsed.role === "super_admin" ||
      parsed.role === "admin" ||
      parsed.role === "editor"
        ? parsed.role
        : "super_admin";

    return {
      userId: "demo-user-001",
      email: parsed.email || "admin@karangtarunasemar.id",
      fullName: parsed.fullName || "Pengurus Demo SEMAR",
      role,
      isDemoMode: true,
    };
  } catch {
    return null;
  }
}
