import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { Profile } from "@/types/database";

const globalForRoles = globalThis as unknown as {
  __semarDemoProfiles?: Profile[];
};

export function getDemoProfiles(): Profile[] {
  if (!globalForRoles.__semarDemoProfiles) {
    const now = new Date().toISOString();
    globalForRoles.__semarDemoProfiles = [
      {
        id: "demo-super-admin",
        full_name: "Super Admin SEMAR [Placeholder]",
        email: "superadmin@karangtarunasemar.id",
        avatar_url: null,
        role: "super_admin",
        is_active: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: "demo-admin",
        full_name: "Admin Organisasi [Placeholder]",
        email: "admin@karangtarunasemar.id",
        avatar_url: null,
        role: "admin",
        is_active: true,
        created_at: now,
        updated_at: now,
      },
      {
        id: "demo-editor",
        full_name: "Editor Medkom [Placeholder]",
        email: "medkom@karangtarunasemar.id",
        avatar_url: null,
        role: "editor",
        is_active: true,
        created_at: now,
        updated_at: now,
      },
    ];
  }
  return globalForRoles.__semarDemoProfiles;
}

export async function listStaffProfiles(): Promise<Profile[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: true });
      if (data) return data as Profile[];
    }
  }
  return getDemoProfiles();
}
