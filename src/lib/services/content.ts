import {
  PLACEHOLDER_ORG_PROFILE,
  PLACEHOLDER_DEPARTMENTS,
  PLACEHOLDER_POSITIONS,
  PLACEHOLDER_MEMBERS,
  PLACEHOLDER_ASSIGNMENTS,
  PLACEHOLDER_PROGRAMS,
  PLACEHOLDER_NEWS,
  PLACEHOLDER_GALLERIES,
  PLACEHOLDER_EVENTS,
  PLACEHOLDER_AUDIT_LOGS,
} from "@/lib/data/placeholder";
import type {
  OrganizationProfile,
  Department,
  Position,
  Member,
  MemberAssignment,
  Program,
  NewsArticle,
  GalleryAlbum,
  CalendarEvent,
  AuditLog,
} from "@/types/database";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";

export interface LocalStoreSnapshot {
  organizationProfile: OrganizationProfile;
  departments: Department[];
  positions: Position[];
  members: Member[];
  assignments: MemberAssignment[];
  programs: Program[];
  news: NewsArticle[];
  galleries: GalleryAlbum[];
  events: CalendarEvent[];
  auditLogs: AuditLog[];
}

// In-memory store for instant local demo/dev CRUD when Supabase env vars are not set.
const globalForStore = globalThis as unknown as {
  __semarLocalStore?: LocalStoreSnapshot;
};

export function getLocalStore(): LocalStoreSnapshot {
  if (!globalForStore.__semarLocalStore) {
    globalForStore.__semarLocalStore = {
      organizationProfile: structuredClone(PLACEHOLDER_ORG_PROFILE),
      departments: structuredClone(PLACEHOLDER_DEPARTMENTS),
      positions: structuredClone(PLACEHOLDER_POSITIONS),
      members: structuredClone(PLACEHOLDER_MEMBERS),
      assignments: structuredClone(PLACEHOLDER_ASSIGNMENTS),
      programs: structuredClone(PLACEHOLDER_PROGRAMS),
      news: structuredClone(PLACEHOLDER_NEWS),
      galleries: structuredClone(PLACEHOLDER_GALLERIES),
      events: structuredClone(PLACEHOLDER_EVENTS),
      auditLogs: structuredClone(PLACEHOLDER_AUDIT_LOGS),
    };
  }
  return globalForStore.__semarLocalStore;
}

export function hydrateAssignments(
  assignments: MemberAssignment[],
  members: Member[],
  positions: Position[],
  departments: Department[]
): MemberAssignment[] {
  const memberMap = new Map(members.map((m) => [m.id, m]));
  const positionMap = new Map(positions.map((p) => [p.id, p]));
  const deptMap = new Map(departments.map((d) => [d.id, d]));

  return assignments
    .map((asg) => ({
      ...asg,
      member: memberMap.get(asg.member_id),
      position: positionMap.get(asg.position_id),
      department: asg.department_id ? deptMap.get(asg.department_id) ?? null : null,
    }))
    .filter((asg) => Boolean(asg.member) && Boolean(asg.position))
    .sort((a, b) => a.sort_order - b.sort_order);
}

export async function getOrganizationProfile(): Promise<OrganizationProfile> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase
        .from("organization_profile")
        .select("*")
        .limit(1)
        .maybeSingle();
      if (data) {
        return {
          ...data,
          mission: Array.isArray(data.mission) ? data.mission : [],
        } as OrganizationProfile;
      }
    }
  }
  return getLocalStore().organizationProfile;
}

export async function getDepartments(includeInactive = false): Promise<Department[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      let query = supabase
        .from("departments")
        .select("*")
        .order("sort_order", { ascending: true });
      if (!includeInactive) {
        query = query.eq("is_active", true);
      }
      const { data } = await query;
      if (data && data.length > 0) {
        return data as Department[];
      }
    }
  }
  return [...getLocalStore().departments]
    .filter((d) => (includeInactive ? true : d.is_active))
    .sort((a, b) => a.sort_order - b.sort_order);
}

export async function getDepartmentBySlug(slug: string): Promise<Department | null> {
  const departments = await getDepartments();
  return departments.find((d) => d.slug === slug) ?? null;
}

export async function getPositions(): Promise<Position[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase
        .from("positions")
        .select("*")
        .order("sort_order", { ascending: true });
      if (data && data.length > 0) {
        return data as Position[];
      }
    }
  }
  return [...getLocalStore().positions].sort((a, b) => a.sort_order - b.sort_order);
}

export async function getOrganizationStructure(includeInactive = false): Promise<{
  positions: Position[];
  members: Member[];
  assignments: MemberAssignment[];
  departments: Department[];
}> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      let memQuery = supabase.from("members").select("*");
      let asgQuery = supabase
        .from("member_assignments")
        .select("*")
        .order("sort_order", { ascending: true });

      if (!includeInactive) {
        memQuery = memQuery.eq("status", "aktif");
        asgQuery = asgQuery.eq("is_active", true);
      }

      const [posRes, memRes, asgRes, deptRes] = await Promise.all([
        supabase.from("positions").select("*").order("sort_order", { ascending: true }),
        memQuery,
        asgQuery,
        supabase.from("departments").select("*").order("sort_order", { ascending: true }),
      ]);
      if (posRes.data && memRes.data && asgRes.data && deptRes.data && posRes.data.length > 0) {
        const positions = posRes.data as Position[];
        const members = memRes.data as Member[];
        const departments = deptRes.data as Department[];
        const assignments = hydrateAssignments(
          asgRes.data as MemberAssignment[],
          members,
          positions,
          departments
        );
        return { positions, members, assignments, departments };
      }
    }
  }

  const store = getLocalStore();
  const filteredMembers = includeInactive
    ? store.members
    : store.members.filter((m) => m.status === "aktif");
  const filteredAssignments = includeInactive
    ? store.assignments
    : store.assignments.filter((a) => a.is_active);
  return {
    positions: [...store.positions].sort((a, b) => a.sort_order - b.sort_order),
    members: filteredMembers,
    assignments: hydrateAssignments(
      filteredAssignments,
      filteredMembers,
      store.positions,
      store.departments
    ),
    departments: [...store.departments].sort((a, b) => a.sort_order - b.sort_order),
  };
}

export async function getPrograms(departmentId?: string): Promise<Program[]> {
  const departments = await getDepartments();
  const deptMap = new Map(departments.map((d) => [d.id, d]));

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      let query = supabase
        .from("programs")
        .select("*")
        .order("target_date", { ascending: true });
      if (departmentId) {
        query = query.eq("department_id", departmentId);
      }
      const { data } = await query;
      if (data) {
        return (data as Program[]).map((p) => ({
          ...p,
          department: deptMap.get(p.department_id),
        }));
      }
    }
  }

  const store = getLocalStore();
  return store.programs
    .filter((p) => (departmentId ? p.department_id === departmentId : true))
    .map((p) => ({
      ...p,
      department: deptMap.get(p.department_id),
    }));
}

export async function getNews(includeUnpublished = false): Promise<NewsArticle[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      let query = supabase
        .from("news")
        .select("*")
        .order("published_at", { ascending: false });
      if (!includeUnpublished) {
        query = query.eq("is_published", true);
      }
      const { data } = await query;
      if (data) {
        return data as NewsArticle[];
      }
    }
  }

  const store = getLocalStore();
  return [...store.news]
    .filter((n) => (includeUnpublished ? true : n.is_published))
    .sort((a, b) => b.published_at.localeCompare(a.published_at));
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle | null> {
  const items = await getNews(false);
  return items.find((item) => item.slug === slug) ?? null;
}

export async function getGalleries(departmentId?: string): Promise<GalleryAlbum[]> {
  const departments = await getDepartments();
  const deptMap = new Map(departments.map((d) => [d.id, d]));

  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      let query = supabase
        .from("galleries")
        .select("*, media:gallery_media(*)")
        .order("event_date", { ascending: false });
      if (departmentId) {
        query = query.eq("department_id", departmentId);
      }
      const { data } = await query;
      if (data) {
        return (data as GalleryAlbum[]).map((g) => ({
          ...g,
          department: g.department_id ? deptMap.get(g.department_id) ?? null : null,
        }));
      }
    }
  }

  const store = getLocalStore();
  return [...store.galleries]
    .filter((g) => (departmentId ? g.department_id === departmentId : true))
    .map((g) => ({
      ...g,
      department: g.department_id ? deptMap.get(g.department_id) ?? null : null,
    }))
    .sort((a, b) => b.event_date.localeCompare(a.event_date));
}

export async function getEvents(): Promise<CalendarEvent[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase
        .from("events")
        .select("*")
        .order("event_date", { ascending: true });
      if (data) {
        return data as CalendarEvent[];
      }
    }
  }

  return [...getLocalStore().events].sort((a, b) =>
    a.event_date.localeCompare(b.event_date)
  );
}

export async function getAuditLogs(): Promise<AuditLog[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data } = await supabase
        .from("audit_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(20);
      if (data) {
        return data as AuditLog[];
      }
    }
  }

  return [...getLocalStore().auditLogs].sort((a, b) =>
    b.created_at.localeCompare(a.created_at)
  );
}
