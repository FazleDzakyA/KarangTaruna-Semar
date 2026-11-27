-- ============================================================================
-- KARANG TARUNA SEMAR - KELURAHAN MANGUNSARI ASRI
-- Initial Structural Seed (7 Departments, 11 Positions, Placeholder Org Profile)
-- ============================================================================

INSERT INTO public.organization_profile (
  id, name, short_name, region_name, slogan, hero_headline, hero_subheadline,
  description, history, philosophy_semar, philosophy_gunungan, philosophy_joglo,
  vision, mission, address, email, phone, active_period
) VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Karang Taruna SEMAR',
  'SEMAR',
  'Kelurahan Mangunsari Asri',
  'Luhur Budaya, Tumbuh Bersama, Mengabdi untuk Sesama.',
  'BERSAMA MEMBANGUN, BERKARYA, DAN MENGABDI.',
  'Wadah pemuda untuk tumbuh bersama, melestarikan budaya, dan memberikan kontribusi nyata bagi masyarakat Kelurahan Mangunsari Asri.',
  '[Deskripsi Placeholder] Karang Taruna SEMAR merupakan organisasi kepemudaan resmi di Kelurahan Mangunsari Asri.',
  '[Sejarah Placeholder] Silakan perbarui sejarah resmi organisasi melalui Dashboard Admin.',
  'Semar melambangkan kebijaksanaan, kesederhanaan, pengayoman, dan kedekatan dengan masyarakat.',
  'Gunungan atau Kayon melambangkan perjalanan kehidupan, keseimbangan alam, dan arah pengabdian.',
  'Joglo melambangkan ruang kebersamaan warga tanpa sekat untuk bermusyawarah dan bergotong royong.',
  '[Visi Placeholder] Mewujudkan generasi muda Kelurahan Mangunsari Asri yang berkarakter luhur, kreatif, dan berdaya guna.',
  '["[Misi Placeholder 1] Menggerakkan pengabdian masyarakat berkelanjutan.", "[Misi Placeholder 2] Melestarikan seni budaya Jawa.", "[Misi Placeholder 3] Mengembangkan ekonomi kreatif pemuda."]'::jsonb,
  '[Alamat Sekretariat Placeholder] Balai Kelurahan Mangunsari Asri',
  'sekretariat@karangtarunasemar.id',
  '+62 812-0000-0000',
  '2025-2028'
) ON CONFLICT (id) DO NOTHING;

-- 7 Departments
INSERT INTO public.departments (id, slug, name, short_description, description, duties, achievements, icon_name, sort_order) VALUES
  ('10000000-0000-0000-0000-000000000001', 'pengabdian-masyarakat', 'Pengabdian Masyarakat', 'Garda depan aksi sosial, gotong royong lingkungan, dan solidaritas warga.', 'Menggerakkan program sosial dan lingkungan di Kelurahan Mangunsari Asri.', '["Koordinasi kerja bakti lintas RW", "Program bantuan sosial dan donor darah"]'::jsonb, '[]'::jsonb, 'HeartHandshake', 1),
  ('10000000-0000-0000-0000-000000000002', 'seni-dan-olahraga', 'Seni dan Olahraga', 'Pelestarian kesenian tradisional Jawa dan pembinaan olahraga pemuda.', 'Mewadahi ekspresi budaya Jawa dan kegiatan sportivitas antarwarga.', '["Pagelaran seni budaya Jawa", "Turnamen olahraga persahabatan pemuda"]'::jsonb, '[]'::jsonb, 'Sparkles', 2),
  ('10000000-0000-0000-0000-000000000003', 'humas', 'Humas', 'Jembatan komunikasi antara SEMAR, pemerintah kelurahan, mitra, dan warga.', 'Menjaga relasi kelembagaan dan menampung aspirasi masyarakat.', '["Koordinasi dengan perangkat kelurahan dan RT/RW", "Pengelolaan kemitraan eksternal"]'::jsonb, '[]'::jsonb, 'Megaphone', 3),
  ('10000000-0000-0000-0000-000000000004', 'perkab', 'Perkab', 'Pengelolaan logistik, inventaris perlengkapan, dan kesiapan teknis kegiatan.', 'Menjamin kesiapan sarana, tata panggung, dan inventaris organisasi.', '["Pendataan dan perawatan inventaris", "Kesiapan teknis setiap agenda"]'::jsonb, '[]'::jsonb, 'Wrench', 4),
  ('10000000-0000-0000-0000-000000000005', 'ekonomi-kreatif', 'Ekonomi Kreatif', 'Pemberdayaan wirausaha muda, pendampingan UMKM warga, dan bazar kreatif.', 'Mendorong kemandirian ekonomi generasi muda Mangunsari Asri.', '["Pendampingan UMKM dan pemasaran digital", "Penyelenggaraan pasar kreatif"]'::jsonb, '[]'::jsonb, 'Store', 5),
  ('10000000-0000-0000-0000-000000000006', 'kerohanian', 'Kerohanian', 'Pembinaan nilai spiritual, akhlak mulia, toleransi, dan kegiatan keagamaan pemuda.', 'Memperkuat landasan spiritual dan harmoni sosial antarwarga.', '["Peringatan hari besar keagamaan", "Kajian rutin dan pembinaan karakter pemuda"]'::jsonb, '[]'::jsonb, 'Sparkles', 6),
  ('10000000-0000-0000-0000-000000000007', 'media-komunikasi', 'Media Komunikasi', 'Pengelolaan dokumentasi visual, desain editorial, media sosial, dan publikasi resmi.', 'Menjadi pusat arsip digital, fotografi, video, dan informasi resmi SEMAR.', '["Pengelolaan website resmi & media sosial", "Dokumentasi foto, video, dan berita kegiatan"]'::jsonb, '[]'::jsonb, 'Camera', 7)
ON CONFLICT (slug) DO NOTHING;

-- 11 Positions (4 Pengurus Inti + 7 Bidang)
INSERT INTO public.positions (id, title, category, department_id, parent_position_id, sort_order, description) VALUES
  ('20000000-0000-0000-0000-000000000001', 'Ketua', 'pengurus_inti', NULL, NULL, 1, 'Pemimpin umum Karang Taruna SEMAR.'),
  ('20000000-0000-0000-0000-000000000002', 'Wakil Ketua', 'pengurus_inti', NULL, '20000000-0000-0000-0000-000000000001', 2, 'Pendamping Ketua dan koordinator lintas bidang.'),
  ('20000000-0000-0000-0000-000000000003', 'Sekretaris', 'pengurus_inti', NULL, '20000000-0000-0000-0000-000000000001', 3, 'Penanggung jawab administrasi dan kesekretariatan.'),
  ('20000000-0000-0000-0000-000000000004', 'Bendahara', 'pengurus_inti', NULL, '20000000-0000-0000-0000-000000000001', 4, 'Penanggung jawab keuangan dan anggaran organisasi.'),
  ('20000000-0000-0000-0000-000000000005', 'Koordinator Pengabdian Masyarakat', 'bidang', '10000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000002', 5, 'Koordinator Bidang Pengabdian Masyarakat.'),
  ('20000000-0000-0000-0000-000000000006', 'Koordinator Seni dan Olahraga', 'bidang', '10000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002', 6, 'Koordinator Bidang Seni dan Olahraga.'),
  ('20000000-0000-0000-0000-000000000007', 'Koordinator Humas', 'bidang', '10000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000003', 7, 'Koordinator Bidang Humas.'),
  ('20000000-0000-0000-0000-000000000008', 'Koordinator Perkab', 'bidang', '10000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000002', 8, 'Koordinator Bidang Perkab.'),
  ('20000000-0000-0000-0000-000000000009', 'Koordinator Ekonomi Kreatif', 'bidang', '10000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000004', 9, 'Koordinator Bidang Ekonomi Kreatif.'),
  ('20000000-0000-0000-0000-000000000010', 'Koordinator Kerohanian', 'bidang', '10000000-0000-0000-0000-000000000006', '20000000-0000-0000-0000-000000000002', 10, 'Koordinator Bidang Kerohanian.'),
  ('20000000-0000-0000-0000-000000000011', 'Koordinator Media Komunikasi', 'bidang', '10000000-0000-0000-0000-000000000007', '20000000-0000-0000-0000-000000000003', 11, 'Koordinator Bidang Media Komunikasi.')
ON CONFLICT (id) DO NOTHING;
