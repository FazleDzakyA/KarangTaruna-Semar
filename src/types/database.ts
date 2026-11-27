export type AdminRole = "super_admin" | "admin" | "editor";

export type MemberStatus = "aktif" | "nonaktif";

export type PositionCategory = "pengurus_inti" | "bidang";

export type ProgramStatus = "direncanakan" | "sedang_berjalan" | "selesai";

export type GalleryCategory =
  | "pengabdian_masyarakat"
  | "seni_dan_budaya"
  | "olahraga"
  | "kerohanian"
  | "ekonomi_kreatif"
  | "kegiatan_organisasi";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  avatar_url: string | null;
  role: AdminRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface OrganizationProfile {
  id: string;
  name: string;
  short_name: string;
  region_name: string;
  slogan: string;
  hero_headline: string;
  hero_subheadline: string;
  description: string;
  history: string;
  philosophy_semar: string;
  philosophy_gunungan: string;
  philosophy_joglo: string;
  vision: string;
  mission: string[];
  address: string;
  email: string;
  phone: string;
  instagram_url: string | null;
  youtube_url: string | null;
  tiktok_url: string | null;
  active_period: string;
  is_placeholder?: boolean;
  created_at: string;
  updated_at: string;
}

export interface Department {
  id: string;
  slug: string;
  name: string;
  short_description: string;
  description: string;
  duties: string[];
  achievements: string[];
  icon_name: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Position {
  id: string;
  title: string;
  category: PositionCategory;
  department_id: string | null;
  parent_position_id: string | null;
  sort_order: number;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface Member {
  id: string;
  full_name: string;
  nickname: string | null;
  photo_url: string | null;
  bio: string;
  phone: string | null;
  whatsapp: string | null;
  instagram_url: string | null;
  tiktok_url: string | null;
  email: string | null;
  status: MemberStatus;
  joined_period: string;
  is_placeholder?: boolean;
  created_at: string;
  updated_at: string;
}

export interface MemberAssignment {
  id: string;
  member_id: string;
  position_id: string;
  department_id: string | null;
  period: string;
  is_coordinator: boolean;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
  member?: Member;
  position?: Position;
  department?: Department | null;
}

export interface Program {
  id: string;
  title: string;
  slug: string;
  department_id: string;
  description: string;
  target_date: string;
  end_date: string | null;
  location: string;
  status: ProgramStatus;
  is_featured: boolean;
  period: string;
  is_placeholder?: boolean;
  created_at: string;
  updated_at: string;
  department?: Department;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  content: string;
  thumbnail_url: string | null;
  author_id: string | null;
  author_name: string;
  published_at: string;
  is_featured: boolean;
  is_published: boolean;
  is_placeholder?: boolean;
  created_at: string;
  updated_at: string;
}

export interface GalleryMedia {
  id: string;
  gallery_id: string;
  image_url: string;
  caption: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  slug: string;
  category: GalleryCategory;
  year: number;
  event_date: string;
  location: string;
  description: string;
  cover_url: string | null;
  department_id: string | null;
  is_placeholder?: boolean;
  created_at: string;
  updated_at: string;
  media?: GalleryMedia[];
  department?: Department | null;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  event_date: string;
  start_time: string;
  end_time: string | null;
  location: string;
  organizer: string;
  department_id: string | null;
  category: string;
  is_highlighted: boolean;
  is_placeholder?: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id: string;
  actor_id: string | null;
  actor_name: string;
  action: string;
  entity_type: string;
  entity_id: string | null;
  details: string;
  created_at: string;
}
