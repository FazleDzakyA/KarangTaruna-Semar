-- ============================================================================
-- MIGRATION 0002: Pemisahan Bidang Kerohanian & Media Komunikasi + Sosial Media Pengurus
-- ============================================================================

-- 1. Tambah kolom WA, IG, dan TikTok pada tabel members
ALTER TABLE public.members
  ADD COLUMN IF NOT EXISTS whatsapp TEXT,
  ADD COLUMN IF NOT EXISTS instagram_url TEXT,
  ADD COLUMN IF NOT EXISTS tiktok_url TEXT;

-- 2. Pisahkan bidang Kerohanian dan Media Komunikasi (menjadi 7 Bidang Organisasi)
UPDATE public.departments
SET
  slug = 'kerohanian',
  name = 'Kerohanian',
  short_description = 'Pembinaan nilai spiritual, akhlak mulia, toleransi, dan kegiatan keagamaan pemuda Kelurahan Mangunsari Asri.',
  description = 'Bidang Kerohanian berperan memperkuat landasan spiritual, etika bermasyarakat, serta harmoni antarwarga melalui peringatan hari besar keagamaan, kajian pemuda, dan bakti sosial bernuansa rohani.',
  duties = '["Menyelenggarakan peringatan hari besar keagamaan bersama warga.", "Mengadakan kajian rutin, majelis silaturahmi, dan pembinaan karakter pemuda.", "Mendorong gerakan kepedulian sosial dan santunan pada momentum keagamaan."]'::jsonb,
  icon_name = 'Sparkles',
  sort_order = 6
WHERE slug = 'kerohanian-dan-media-komunikasi';

INSERT INTO public.departments (id, slug, name, short_description, description, duties, achievements, icon_name, sort_order, is_active)
VALUES (
  '10000000-0000-0000-0000-000000000007',
  'media-komunikasi',
  'Media Komunikasi',
  'Pengelolaan dokumentasi visual, desain editorial, media sosial, dan publikasi informasi resmi Karang Taruna SEMAR.',
  'Bidang Media Komunikasi (Medkom) menjadi pusat informasi dan arsip digital organisasi—mengelola website resmi, media sosial, fotografi, videografi, serta narasi publikasi bernuansa Javanese Heritage.',
  '["Mengelola website resmi, media sosial, serta kanal publikasi digital SEMAR.", "Mendokumentasikan seluruh kegiatan organisasi dalam bentuk foto, video, dan liputan berita.", "Menjaga konsistensi identitas visual dan standar komunikasi publik Karang Taruna SEMAR."]'::jsonb,
  '["Peluncuran portal digital dan arsip dokumentasi Karang Taruna SEMAR."]'::jsonb,
  'Camera',
  7,
  TRUE
)
ON CONFLICT (slug) DO NOTHING;

-- 3. Pisahkan posisi jabatan Kerohanian & Media Komunikasi (total 11 posisi: 4 Inti + 7 Bidang)
UPDATE public.positions
SET
  title = 'Koordinator Kerohanian',
  description = 'Memimpin kegiatan pembinaan spiritual, toleransi, dan agenda keagamaan pemuda.'
WHERE id = '20000000-0000-0000-0000-000000000010';

INSERT INTO public.positions (id, title, category, department_id, parent_position_id, sort_order, description)
VALUES (
  '20000000-0000-0000-0000-000000000011',
  'Koordinator Media Komunikasi',
  'bidang',
  (SELECT id FROM public.departments WHERE slug = 'media-komunikasi' LIMIT 1),
  '20000000-0000-0000-0000-000000000003',
  11,
  'Memimpin dokumentasi, desain visual, dan pengelolaan media digital resmi SEMAR.'
)
ON CONFLICT (id) DO NOTHING;
