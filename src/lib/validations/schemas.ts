import { z } from "zod";

export const organizationProfileSchema = z.object({
  name: z.string().min(3, "Nama organisasi minimal 3 karakter"),
  short_name: z.string().min(2, "Nama singkat minimal 2 karakter"),
  region_name: z.string().min(3, "Wilayah wajib diisi"),
  slogan: z.string().min(5, "Slogan wajib diisi"),
  hero_headline: z.string().min(5, "Headline hero wajib diisi"),
  hero_subheadline: z.string().min(10, "Subheadline hero wajib diisi"),
  description: z.string().min(20, "Deskripsi minimal 20 karakter"),
  history: z.string().min(20, "Sejarah minimal 20 karakter"),
  philosophy_semar: z.string().min(10, "Filosofi Semar wajib diisi"),
  philosophy_gunungan: z.string().min(10, "Filosofi Gunungan wajib diisi"),
  philosophy_joglo: z.string().min(10, "Filosofi Joglo wajib diisi"),
  vision: z.string().min(10, "Visi wajib diisi"),
  mission: z.array(z.string().min(3)).min(1, "Minimal 1 poin misi"),
  address: z.string().min(5, "Alamat wajib diisi"),
  email: z.string().email("Format email tidak valid"),
  phone: z.string().min(6, "Nomor kontak wajib diisi"),
  instagram_url: z.string().nullable().optional(),
  youtube_url: z.string().nullable().optional(),
  tiktok_url: z.string().nullable().optional(),
  active_period: z.string().min(4, "Periode aktif wajib diisi"),
});

export const memberSchema = z.object({
  full_name: z.string().min(2, "Nama lengkap wajib diisi"),
  nickname: z.string().nullable().optional(),
  photo_url: z.string().nullable().optional(),
  bio: z.string().min(5, "Deskripsi singkat wajib diisi"),
  phone: z.string().nullable().optional(),
  whatsapp: z.string().nullable().optional(),
  instagram_url: z.string().nullable().optional(),
  tiktok_url: z.string().nullable().optional(),
  email: z.string().email("Email tidak valid").nullable().optional().or(z.literal("")),
  status: z.enum(["aktif", "nonaktif"]),
  joined_period: z.string().min(4, "Periode bergabung wajib diisi"),
  position_id: z.string().min(1, "Jabatan wajib dipilih"),
  department_id: z.string().nullable().optional(),
  is_coordinator: z.boolean().default(false),
});

export const positionSchema = z.object({
  title: z.string().min(2, "Nama jabatan wajib diisi"),
  category: z.enum(["pengurus_inti", "bidang"]),
  department_id: z.string().nullable().optional(),
  parent_position_id: z.string().nullable().optional(),
  sort_order: z.number().int().min(1),
  description: z.string().default(""),
});

export const departmentSchema = z.object({
  name: z.string().min(2, "Nama bidang wajib diisi"),
  slug: z.string().min(2, "Slug wajib diisi"),
  short_description: z.string().min(10, "Deskripsi singkat wajib diisi"),
  description: z.string().min(20, "Deskripsi lengkap wajib diisi"),
  duties: z.array(z.string().min(3)).min(1, "Minimal 1 tugas pokok"),
  achievements: z.array(z.string()).default([]),
  icon_name: z.string().min(1, "Ikon wajib dipilih"),
  sort_order: z.number().int().min(1),
  is_active: z.boolean().default(true),
});

export const programSchema = z.object({
  title: z.string().min(3, "Nama program wajib diisi"),
  department_id: z.string().min(1, "Bidang penanggung jawab wajib dipilih"),
  description: z.string().min(10, "Deskripsi program wajib diisi"),
  target_date: z.string().min(4, "Tanggal program wajib diisi"),
  end_date: z.string().nullable().optional(),
  location: z.string().min(2, "Lokasi wajib diisi"),
  status: z.enum(["direncanakan", "sedang_berjalan", "selesai"]),
  is_featured: z.boolean().default(false),
  period: z.string().min(4, "Periode wajib diisi"),
});

export const newsSchema = z.object({
  title: z.string().min(5, "Judul berita minimal 5 karakter"),
  slug: z.string().min(3, "Slug wajib diisi"),
  category: z.string().min(2, "Kategori wajib diisi"),
  summary: z.string().min(15, "Ringkasan minimal 15 karakter"),
  content: z.string().min(30, "Konten berita minimal 30 karakter"),
  thumbnail_url: z.string().nullable().optional(),
  author_name: z.string().min(2, "Nama penulis wajib diisi"),
  published_at: z.string().min(4, "Tanggal publikasi wajib diisi"),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
});

export const gallerySchema = z.object({
  title: z.string().min(3, "Judul album wajib diisi"),
  slug: z.string().min(3, "Slug wajib diisi"),
  category: z.enum([
    "pengabdian_masyarakat",
    "seni_dan_budaya",
    "olahraga",
    "kerohanian",
    "ekonomi_kreatif",
    "kegiatan_organisasi",
  ]),
  year: z.number().int().min(2000).max(2100),
  event_date: z.string().min(4, "Tanggal kegiatan wajib diisi"),
  location: z.string().min(2, "Lokasi wajib diisi"),
  description: z.string().min(10, "Deskripsi album wajib diisi"),
  cover_url: z.string().nullable().optional(),
  department_id: z.string().nullable().optional(),
});

export const eventSchema = z.object({
  title: z.string().min(3, "Nama kegiatan wajib diisi"),
  description: z.string().min(10, "Deskripsi wajib diisi"),
  event_date: z.string().min(4, "Tanggal kegiatan wajib diisi"),
  start_time: z.string().min(2, "Waktu mulai wajib diisi"),
  end_time: z.string().nullable().optional(),
  location: z.string().min(2, "Lokasi wajib diisi"),
  organizer: z.string().min(2, "Penyelenggara wajib diisi"),
  department_id: z.string().nullable().optional(),
  category: z.string().min(2, "Kategori wajib diisi"),
  is_highlighted: z.boolean().default(false),
});

export const contactMessageSchema = z.object({
  name: z.string().min(2, "Nama lengkap wajib diisi"),
  email: z.string().email("Email tidak valid"),
  subject: z.string().min(4, "Subjek pesan wajib diisi"),
  message: z.string().min(15, "Pesan minimal 15 karakter"),
});
