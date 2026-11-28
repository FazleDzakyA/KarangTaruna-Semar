"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  DEMO_SESSION_COOKIE,
  getAdminSession,
  hasRequiredRole,
} from "@/lib/auth/session";
import { getLocalStore } from "@/lib/services/content";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import {
  departmentSchema,
  eventSchema,
  gallerySchema,
  memberSchema,
  newsSchema,
  organizationProfileSchema,
  positionSchema,
  programSchema,
} from "@/lib/validations/schemas";
import { slugify } from "@/lib/utils";
import type { AdminRole } from "@/types/database";

export interface ActionResult {
  ok: boolean;
  error?: string;
  message?: string;
}

async function recordAudit(
  actorName: string,
  actorId: string | null,
  action: string,
  entityType: string,
  entityId: string | null,
  details: string
) {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      await supabase.from("audit_logs").insert({
        actor_id: actorId,
        actor_name: actorName,
        action,
        entity_type: entityType,
        entity_id: entityId,
        details,
      });
      return;
    }
  }
  const store = getLocalStore();
  store.auditLogs.unshift({
    id: `log-${Date.now()}`,
    actor_id: actorId,
    actor_name: actorName,
    action,
    entity_type: entityType,
    entity_id: entityId,
    details,
    created_at: new Date().toISOString(),
  });
}

function revalidateAllPublic() {
  revalidatePath("/");
  revalidatePath("/profil");
  revalidatePath("/struktur-organisasi");
  revalidatePath("/bidang");
  revalidatePath("/program-kerja");
  revalidatePath("/galeri");
  revalidatePath("/berita");
  revalidatePath("/kalender");
  revalidatePath("/kontak");
  revalidatePath("/admin");
}

// ============================================================================
// AUTH ACTIONS
// ============================================================================
export async function loginAdminAction(formData: FormData): Promise<ActionResult> {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const demoRole = String(formData.get("demoRole") || "super_admin") as AdminRole;

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return { ok: false, error: "Supabase client gagal dibuat." };

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { ok: false, error: "Email atau kata sandi tidak valid." };
    }
    redirect("/admin");
  }

  // Local Demo Mode Login
  const cookieStore = await cookies();
  cookieStore.set(
    DEMO_SESSION_COOKIE,
    JSON.stringify({
      email: email || "pengurus@karangtarunasemar.id",
      fullName: `Pengurus (${demoRole.replace("_", " ").toUpperCase()})`,
      role: demoRole,
    }),
    { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 12 }
  );
  redirect("/admin");
}

export async function logoutAdminAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) await supabase.auth.signOut();
  }
  const cookieStore = await cookies();
  cookieStore.delete(DEMO_SESSION_COOKIE);
  redirect("/admin/login");
}

export async function switchDemoRoleAction(role: AdminRole): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !session.isDemoMode) {
    return { ok: false, error: "Hanya tersedia pada mode pratinjau lokal." };
  }
  const cookieStore = await cookies();
  cookieStore.set(
    DEMO_SESSION_COOKIE,
    JSON.stringify({
      email: session.email,
      fullName: `Pengurus (${role.replace("_", " ").toUpperCase()})`,
      role,
    }),
    { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 12 }
  );
  revalidatePath("/admin");
  return { ok: true, message: `Peran aktif diubah ke ${role}` };
}

// ============================================================================
// ORGANIZATION PROFILE
// ============================================================================
export async function updateOrganizationProfileAction(
  payload: Record<string, unknown>
): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "admin")) {
    return { ok: false, error: "Akses ditolak. Memerlukan peran Admin atau Super Admin." };
  }

  const parsed = organizationProfileSchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || "Data profil tidak valid." };
  }

  const now = new Date().toISOString();

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data: existing } = await supabase
        .from("organization_profile")
        .select("id")
        .limit(1)
        .maybeSingle();

      if (existing) {
        const { error } = await supabase
          .from("organization_profile")
          .update({ ...parsed.data, updated_at: now })
          .eq("id", existing.id);
        if (error) return { ok: false, error: error.message };
      } else {
        const { error } = await supabase
          .from("organization_profile")
          .insert({ ...parsed.data });
        if (error) return { ok: false, error: error.message };
      }
    }
  } else {
    const store = getLocalStore();
    store.organizationProfile = {
      ...store.organizationProfile,
      ...parsed.data,
      instagram_url: parsed.data.instagram_url ?? null,
      youtube_url: parsed.data.youtube_url ?? null,
      tiktok_url: parsed.data.tiktok_url ?? null,
      is_placeholder: false,
      updated_at: now,
    };
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    "UPDATE",
    "organization_profile",
    null,
    "Memperbarui profil & filosofi organisasi SEMAR"
  );
  revalidateAllPublic();
  return { ok: true, message: "Profil organisasi berhasil diperbarui." };
}

// ============================================================================
// MEMBERS & STRUCTURE
// ============================================================================
export async function upsertMemberAction(
  payload: Record<string, unknown> & { id?: string }
): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "admin")) {
    return { ok: false, error: "Akses ditolak. Memerlukan peran Admin." };
  }

  const parsed = memberSchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || "Data pengurus tidak valid." };
  }

  const now = new Date().toISOString();
  const memberId = payload.id || `mem-${Date.now()}`;

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      if (payload.id) {
        const { error } = await supabase
          .from("members")
          .update({
            full_name: parsed.data.full_name,
            nickname: parsed.data.nickname || null,
            photo_url: parsed.data.photo_url || null,
            bio: parsed.data.bio,
            phone: parsed.data.phone || null,
            whatsapp: parsed.data.whatsapp || null,
            instagram_url: parsed.data.instagram_url || null,
            tiktok_url: parsed.data.tiktok_url || null,
            email: parsed.data.email || null,
            status: parsed.data.status,
            joined_period: parsed.data.joined_period,
          })
          .eq("id", payload.id);
        if (error) return { ok: false, error: error.message };

        const { data: existingAsg } = await supabase
          .from("member_assignments")
          .select("id")
          .eq("member_id", payload.id)
          .limit(1)
          .maybeSingle();

        if (existingAsg) {
          await supabase
            .from("member_assignments")
            .update({
              position_id: parsed.data.position_id,
              department_id: parsed.data.department_id || null,
              is_coordinator: parsed.data.is_coordinator,
              is_active: parsed.data.status === "aktif",
            })
            .eq("id", existingAsg.id);
        } else {
          await supabase.from("member_assignments").insert({
            member_id: payload.id,
            position_id: parsed.data.position_id,
            department_id: parsed.data.department_id || null,
            period: parsed.data.joined_period,
            is_coordinator: parsed.data.is_coordinator,
            is_active: parsed.data.status === "aktif",
            sort_order: 99,
          });
        }
      } else {
        const { data: inserted, error } = await supabase
          .from("members")
          .insert({
            full_name: parsed.data.full_name,
            nickname: parsed.data.nickname || null,
            photo_url: parsed.data.photo_url || null,
            bio: parsed.data.bio,
            phone: parsed.data.phone || null,
            whatsapp: parsed.data.whatsapp || null,
            instagram_url: parsed.data.instagram_url || null,
            tiktok_url: parsed.data.tiktok_url || null,
            email: parsed.data.email || null,
            status: parsed.data.status,
            joined_period: parsed.data.joined_period,
          })
          .select("id")
          .single();
        if (error) return { ok: false, error: error.message };

        await supabase.from("member_assignments").insert({
          member_id: inserted.id,
          position_id: parsed.data.position_id,
          department_id: parsed.data.department_id || null,
          period: parsed.data.joined_period,
          is_coordinator: parsed.data.is_coordinator,
          is_active: parsed.data.status === "aktif",
          sort_order: 99,
        });
      }
    }
  } else {
    const store = getLocalStore();
    const existingIdx = store.members.findIndex((m) => m.id === payload.id);
    if (existingIdx >= 0) {
      store.members[existingIdx] = {
        ...store.members[existingIdx],
        full_name: parsed.data.full_name,
        nickname: parsed.data.nickname || null,
        photo_url: parsed.data.photo_url || "/images/placeholders/avatar-semar.svg",
        bio: parsed.data.bio,
        phone: parsed.data.phone || null,
        whatsapp: parsed.data.whatsapp || null,
        instagram_url: parsed.data.instagram_url || null,
        tiktok_url: parsed.data.tiktok_url || null,
        email: parsed.data.email || null,
        status: parsed.data.status,
        joined_period: parsed.data.joined_period,
        is_placeholder: false,
        updated_at: now,
      };
      const asgIdx = store.assignments.findIndex((a) => a.member_id === payload.id);
      if (asgIdx >= 0) {
        store.assignments[asgIdx] = {
          ...store.assignments[asgIdx],
          position_id: parsed.data.position_id,
          department_id: parsed.data.department_id || null,
          is_coordinator: parsed.data.is_coordinator,
          is_active: parsed.data.status === "aktif",
          updated_at: now,
        };
      }
    } else {
      store.members.push({
        id: memberId,
        full_name: parsed.data.full_name,
        nickname: parsed.data.nickname || null,
        photo_url: parsed.data.photo_url || "/images/placeholders/avatar-semar.svg",
        bio: parsed.data.bio,
        phone: parsed.data.phone || null,
        whatsapp: parsed.data.whatsapp || null,
        instagram_url: parsed.data.instagram_url || null,
        tiktok_url: parsed.data.tiktok_url || null,
        email: parsed.data.email || null,
        status: parsed.data.status,
        joined_period: parsed.data.joined_period,
        is_placeholder: false,
        created_at: now,
        updated_at: now,
      });
      store.assignments.push({
        id: `asg-${Date.now()}`,
        member_id: memberId,
        position_id: parsed.data.position_id,
        department_id: parsed.data.department_id || null,
        period: parsed.data.joined_period,
        is_coordinator: parsed.data.is_coordinator,
        is_active: parsed.data.status === "aktif",
        sort_order: store.assignments.length + 1,
        created_at: now,
        updated_at: now,
      });
    }
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    payload.id ? "UPDATE" : "CREATE",
    "members",
    memberId,
    `${payload.id ? "Memperbarui" : "Menambahkan"} pengurus: ${parsed.data.full_name}`
  );
  revalidateAllPublic();
  revalidatePath("/admin/pengurus");
  return { ok: true, message: "Data pengurus berhasil disimpan." };
}

export async function deleteMemberAction(id: string): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "admin")) {
    return { ok: false, error: "Akses ditolak." };
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase.from("members").delete().eq("id", id);
      if (error) return { ok: false, error: error.message };
    }
  } else {
    const store = getLocalStore();
    store.members = store.members.filter((m) => m.id !== id);
    store.assignments = store.assignments.filter((a) => a.member_id !== id);
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    "DELETE",
    "members",
    id,
    "Menghapus data pengurus"
  );
  revalidateAllPublic();
  revalidatePath("/admin/pengurus");
  return { ok: true, message: "Pengurus berhasil dihapus." };
}

export async function updatePositionHierarchyAction(
  positionId: string,
  parentPositionId: string | null
): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "admin")) {
    return { ok: false, error: "Akses ditolak." };
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase
        .from("positions")
        .update({ parent_position_id: parentPositionId })
        .eq("id", positionId);
      if (error) return { ok: false, error: error.message };
    }
  } else {
    const store = getLocalStore();
    const pos = store.positions.find((p) => p.id === positionId);
    if (pos) pos.parent_position_id = parentPositionId;
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    "UPDATE",
    "positions",
    positionId,
    "Memperbarui garis koordinasi jabatan"
  );
  revalidateAllPublic();
  revalidatePath("/admin/pengurus");
  return { ok: true, message: "Garis koordinasi diperbarui." };
}

export async function upsertPositionAction(
  payload: Record<string, unknown> & { id?: string }
): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "admin")) {
    return { ok: false, error: "Akses ditolak. Memerlukan peran Admin." };
  }

  const parsed = positionSchema.safeParse({
    ...payload,
    sort_order: Number(payload.sort_order || 1),
  });
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Data jabatan struktur tidak valid.",
    };
  }

  const now = new Date().toISOString();
  const id = payload.id || `pos-${Date.now()}`;
  const row = {
    title: parsed.data.title,
    category: parsed.data.category,
    department_id: parsed.data.department_id || null,
    parent_position_id: parsed.data.parent_position_id || null,
    sort_order: parsed.data.sort_order,
    description: parsed.data.description || "",
  };

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      if (payload.id) {
        const { error } = await supabase
          .from("positions")
          .update(row)
          .eq("id", payload.id);
        if (error) return { ok: false, error: error.message };
      } else {
        const { error } = await supabase.from("positions").insert(row);
        if (error) return { ok: false, error: error.message };
      }
    }
  } else {
    const store = getLocalStore();
    const idx = store.positions.findIndex((p) => p.id === payload.id);
    if (idx >= 0) {
      store.positions[idx] = {
        ...store.positions[idx],
        ...row,
        updated_at: now,
      };
    } else {
      store.positions.push({
        id,
        ...row,
        created_at: now,
        updated_at: now,
      });
    }
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    payload.id ? "UPDATE" : "CREATE",
    "positions",
    id,
    `${payload.id ? "Memperbarui" : "Menambahkan"} jabatan struktur: ${row.title}`
  );
  revalidateAllPublic();
  revalidatePath("/admin/pengurus");
  return { ok: true, message: "Jabatan struktur berhasil disimpan." };
}

export async function deletePositionAction(id: string): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "admin")) {
    return { ok: false, error: "Akses ditolak. Memerlukan peran Admin." };
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase.from("positions").delete().eq("id", id);
      if (error) return { ok: false, error: error.message };
    }
  } else {
    const store = getLocalStore();
    store.positions = store.positions
      .filter((p) => p.id !== id)
      .map((p) => (p.parent_position_id === id ? { ...p, parent_position_id: null } : p));
    store.assignments = store.assignments.filter((a) => a.position_id !== id);
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    "DELETE",
    "positions",
    id,
    "Menghapus jabatan dari struktur organisasi"
  );
  revalidateAllPublic();
  revalidatePath("/admin/pengurus");
  return { ok: true, message: "Jabatan struktur berhasil dihapus." };
}

// ============================================================================
// DEPARTMENTS (BIDANG)
// ============================================================================
export async function upsertDepartmentAction(
  payload: Record<string, unknown> & { id?: string }
): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "admin")) {
    return { ok: false, error: "Akses ditolak." };
  }

  const parsed = departmentSchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || "Data bidang tidak valid." };
  }

  const now = new Date().toISOString();
  const id = payload.id || `dept-${Date.now()}`;

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      if (payload.id) {
        const { error } = await supabase
          .from("departments")
          .update(parsed.data)
          .eq("id", payload.id);
        if (error) return { ok: false, error: error.message };
      } else {
        const { error } = await supabase.from("departments").insert(parsed.data);
        if (error) return { ok: false, error: error.message };
      }
    }
  } else {
    const store = getLocalStore();
    const idx = store.departments.findIndex((d) => d.id === payload.id);
    if (idx >= 0) {
      store.departments[idx] = {
        ...store.departments[idx],
        ...parsed.data,
        updated_at: now,
      };
    } else {
      store.departments.push({
        id,
        ...parsed.data,
        created_at: now,
        updated_at: now,
      });
    }
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    payload.id ? "UPDATE" : "CREATE",
    "departments",
    id,
    `Memperbarui bidang: ${parsed.data.name}`
  );
  revalidateAllPublic();
  revalidatePath("/admin/bidang");
  return { ok: true, message: "Data bidang berhasil disimpan." };
}

export async function deleteDepartmentAction(id: string): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "admin")) {
    return { ok: false, error: "Akses ditolak. Memerlukan peran Admin." };
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase.from("departments").delete().eq("id", id);
      if (error) return { ok: false, error: error.message };
    }
  } else {
    const store = getLocalStore();
    store.departments = store.departments.filter((d) => d.id !== id);
    store.positions = store.positions.map((p) =>
      p.department_id === id ? { ...p, department_id: null } : p
    );
    store.assignments = store.assignments.map((a) =>
      a.department_id === id ? { ...a, department_id: null } : a
    );
    store.programs = store.programs.filter((p) => p.department_id !== id);
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    "DELETE",
    "departments",
    id,
    "Menghapus bidang organisasi"
  );
  revalidateAllPublic();
  revalidatePath("/admin/bidang");
  revalidatePath("/admin/pengurus");
  return { ok: true, message: "Bidang organisasi berhasil dihapus." };
}

// ============================================================================
// PROGRAMS (PROGRAM KERJA)
// ============================================================================
export async function upsertProgramAction(
  payload: Record<string, unknown> & { id?: string }
): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "editor")) {
    return { ok: false, error: "Akses ditolak." };
  }

  const parsed = programSchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || "Data program tidak valid." };
  }

  const now = new Date().toISOString();
  const id = payload.id || `prog-${Date.now()}`;
  const slug = slugify(parsed.data.title) || id;

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const dataRow = {
        ...parsed.data,
        slug,
        end_date: parsed.data.end_date || null,
      };
      if (payload.id) {
        const { error } = await supabase
          .from("programs")
          .update(dataRow)
          .eq("id", payload.id);
        if (error) return { ok: false, error: error.message };
      } else {
        const { error } = await supabase.from("programs").insert(dataRow);
        if (error) return { ok: false, error: error.message };
      }
    }
  } else {
    const store = getLocalStore();
    const idx = store.programs.findIndex((p) => p.id === payload.id);
    const row = {
      id,
      slug,
      ...parsed.data,
      end_date: parsed.data.end_date || null,
      is_placeholder: false,
      created_at: idx >= 0 ? store.programs[idx].created_at : now,
      updated_at: now,
    };
    if (idx >= 0) store.programs[idx] = row;
    else store.programs.unshift(row);
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    payload.id ? "UPDATE" : "CREATE",
    "programs",
    id,
    `Menyimpan program kerja: ${parsed.data.title}`
  );
  revalidateAllPublic();
  revalidatePath("/admin/program");
  return { ok: true, message: "Program kerja berhasil disimpan." };
}

export async function deleteProgramAction(id: string): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "editor")) {
    return { ok: false, error: "Akses ditolak." };
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase.from("programs").delete().eq("id", id);
      if (error) return { ok: false, error: error.message };
    }
  } else {
    const store = getLocalStore();
    store.programs = store.programs.filter((p) => p.id !== id);
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    "DELETE",
    "programs",
    id,
    "Menghapus program kerja"
  );
  revalidateAllPublic();
  revalidatePath("/admin/program");
  return { ok: true, message: "Program kerja dihapus." };
}

// ============================================================================
// NEWS (BERITA)
// ============================================================================
export async function upsertNewsAction(
  payload: Record<string, unknown> & { id?: string }
): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "editor")) {
    return { ok: false, error: "Akses ditolak." };
  }

  const parsed = newsSchema.safeParse({
    ...payload,
    slug: payload.slug || slugify(String(payload.title || "")),
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || "Data berita tidak valid." };
  }

  const now = new Date().toISOString();
  const id = payload.id || `news-${Date.now()}`;

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const row = {
        ...parsed.data,
        thumbnail_url: parsed.data.thumbnail_url || null,
        author_id: session.userId,
      };
      if (payload.id) {
        const { error } = await supabase.from("news").update(row).eq("id", payload.id);
        if (error) return { ok: false, error: error.message };
      } else {
        const { error } = await supabase.from("news").insert(row);
        if (error) return { ok: false, error: error.message };
      }
    }
  } else {
    const store = getLocalStore();
    const idx = store.news.findIndex((n) => n.id === payload.id);
    const row = {
      id,
      ...parsed.data,
      thumbnail_url:
        parsed.data.thumbnail_url || "/images/placeholders/editorial-hero.svg",
      author_id: null,
      is_placeholder: false,
      created_at: idx >= 0 ? store.news[idx].created_at : now,
      updated_at: now,
    };
    if (idx >= 0) store.news[idx] = row;
    else store.news.unshift(row);
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    payload.id ? "UPDATE" : "CREATE",
    "news",
    id,
    `Menyimpan artikel berita: ${parsed.data.title}`
  );
  revalidateAllPublic();
  revalidatePath("/admin/berita");
  return { ok: true, message: "Berita berhasil disimpan." };
}

export async function deleteNewsAction(id: string): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "editor")) {
    return { ok: false, error: "Akses ditolak." };
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase.from("news").delete().eq("id", id);
      if (error) return { ok: false, error: error.message };
    }
  } else {
    const store = getLocalStore();
    store.news = store.news.filter((n) => n.id !== id);
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    "DELETE",
    "news",
    id,
    "Menghapus berita"
  );
  revalidateAllPublic();
  revalidatePath("/admin/berita");
  return { ok: true, message: "Berita berhasil dihapus." };
}

// ============================================================================
// GALLERIES (DOKUMENTASI)
// ============================================================================
export async function upsertGalleryAction(
  payload: Record<string, unknown> & { id?: string }
): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "editor")) {
    return { ok: false, error: "Akses ditolak." };
  }

  const parsed = gallerySchema.safeParse({
    ...payload,
    year: Number(payload.year),
    slug: payload.slug || slugify(String(payload.title || "")),
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || "Data galeri tidak valid." };
  }

  const now = new Date().toISOString();
  const id = payload.id || `gal-${Date.now()}`;
  const cover = parsed.data.cover_url || "/images/placeholders/editorial-culture.svg";

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const row = {
        ...parsed.data,
        cover_url: cover,
        department_id: parsed.data.department_id || null,
      };
      if (payload.id) {
        const { error } = await supabase.from("galleries").update(row).eq("id", payload.id);
        if (error) return { ok: false, error: error.message };
      } else {
        const { data: inserted, error } = await supabase
          .from("galleries")
          .insert(row)
          .select("id")
          .single();
        if (error) return { ok: false, error: error.message };
        await supabase.from("gallery_media").insert({
          gallery_id: inserted.id,
          image_url: cover,
          caption: parsed.data.title,
          sort_order: 1,
        });
      }
    }
  } else {
    const store = getLocalStore();
    const idx = store.galleries.findIndex((g) => g.id === payload.id);
    const existingMedia = idx >= 0 ? store.galleries[idx].media : undefined;
    const row = {
      id,
      ...parsed.data,
      cover_url: cover,
      department_id: parsed.data.department_id || null,
      is_placeholder: false,
      created_at: idx >= 0 ? store.galleries[idx].created_at : now,
      updated_at: now,
      media: existingMedia ?? [
        {
          id: `gm-${Date.now()}`,
          gallery_id: id,
          image_url: cover,
          caption: parsed.data.title,
          sort_order: 1,
          created_at: now,
          updated_at: now,
        },
      ],
    };
    if (idx >= 0) store.galleries[idx] = row;
    else store.galleries.unshift(row);
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    payload.id ? "UPDATE" : "CREATE",
    "galleries",
    id,
    `Menyimpan album galeri: ${parsed.data.title}`
  );
  revalidateAllPublic();
  revalidatePath("/admin/galeri");
  return { ok: true, message: "Album galeri berhasil disimpan." };
}

export async function deleteGalleryAction(id: string): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "editor")) {
    return { ok: false, error: "Akses ditolak." };
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase.from("galleries").delete().eq("id", id);
      if (error) return { ok: false, error: error.message };
    }
  } else {
    const store = getLocalStore();
    store.galleries = store.galleries.filter((g) => g.id !== id);
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    "DELETE",
    "galleries",
    id,
    "Menghapus album galeri"
  );
  revalidateAllPublic();
  revalidatePath("/admin/galeri");
  return { ok: true, message: "Album galeri dihapus." };
}

// ============================================================================
// EVENTS (KALENDER KEGIATAN)
// ============================================================================
export async function upsertEventAction(
  payload: Record<string, unknown> & { id?: string }
): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "editor")) {
    return { ok: false, error: "Akses ditolak." };
  }

  const parsed = eventSchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message || "Data agenda tidak valid." };
  }

  const now = new Date().toISOString();
  const id = payload.id || `evt-${Date.now()}`;

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const row = {
        ...parsed.data,
        end_time: parsed.data.end_time || null,
        department_id: parsed.data.department_id || null,
      };
      if (payload.id) {
        const { error } = await supabase.from("events").update(row).eq("id", payload.id);
        if (error) return { ok: false, error: error.message };
      } else {
        const { error } = await supabase.from("events").insert(row);
        if (error) return { ok: false, error: error.message };
      }
    }
  } else {
    const store = getLocalStore();
    const idx = store.events.findIndex((e) => e.id === payload.id);
    const row = {
      id,
      ...parsed.data,
      end_time: parsed.data.end_time || null,
      department_id: parsed.data.department_id || null,
      is_placeholder: false,
      created_at: idx >= 0 ? store.events[idx].created_at : now,
      updated_at: now,
    };
    if (idx >= 0) store.events[idx] = row;
    else store.events.push(row);
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    payload.id ? "UPDATE" : "CREATE",
    "events",
    id,
    `Menyimpan agenda kegiatan: ${parsed.data.title}`
  );
  revalidateAllPublic();
  revalidatePath("/admin/kalender");
  return { ok: true, message: "Agenda kegiatan berhasil disimpan." };
}

export async function deleteEventAction(id: string): Promise<ActionResult> {
  const session = await getAdminSession();
  if (!session || !hasRequiredRole(session.role, "editor")) {
    return { ok: false, error: "Akses ditolak." };
  }

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { error } = await supabase.from("events").delete().eq("id", id);
      if (error) return { ok: false, error: error.message };
    }
  } else {
    const store = getLocalStore();
    store.events = store.events.filter((e) => e.id !== id);
  }

  await recordAudit(
    session.fullName,
    session.isDemoMode ? null : session.userId,
    "DELETE",
    "events",
    id,
    "Menghapus agenda kegiatan"
  );
  revalidateAllPublic();
  revalidatePath("/admin/kalender");
  return { ok: true, message: "Agenda kegiatan dihapus." };
}
