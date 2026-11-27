-- ============================================================================
-- KARANG TARUNA SEMAR - KELURAHAN MANGUNSARI ASRI
-- Initial Database Migration (PostgreSQL / Supabase)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Helper function for updated_at triggers
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. PROFILES (Admin & Editorial Users linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  avatar_url TEXT,
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('super_admin', 'admin', 'editor')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. ORGANIZATION PROFILE
CREATE TABLE IF NOT EXISTS public.organization_profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  region_name TEXT NOT NULL,
  slogan TEXT NOT NULL,
  hero_headline TEXT NOT NULL,
  hero_subheadline TEXT NOT NULL,
  description TEXT NOT NULL,
  history TEXT NOT NULL,
  philosophy_semar TEXT NOT NULL,
  philosophy_gunungan TEXT NOT NULL,
  philosophy_joglo TEXT NOT NULL,
  vision TEXT NOT NULL,
  mission JSONB NOT NULL DEFAULT '[]'::jsonb,
  address TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  instagram_url TEXT,
  youtube_url TEXT,
  tiktok_url TEXT,
  active_period TEXT NOT NULL DEFAULT '2025-2028',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. DEPARTMENTS (6 Bidang Organisasi)
CREATE TABLE IF NOT EXISTS public.departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  short_description TEXT NOT NULL,
  description TEXT NOT NULL,
  duties JSONB NOT NULL DEFAULT '[]'::jsonb,
  achievements JSONB NOT NULL DEFAULT '[]'::jsonb,
  icon_name TEXT NOT NULL DEFAULT 'Users',
  sort_order INT NOT NULL DEFAULT 1,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. POSITIONS (10 Jabatan: 4 Pengurus Inti + 6 Bidang Organisasi)
CREATE TABLE IF NOT EXISTS public.positions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('pengurus_inti', 'bidang')),
  department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
  parent_position_id UUID REFERENCES public.positions(id) ON DELETE SET NULL,
  sort_order INT NOT NULL DEFAULT 1,
  description TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. MEMBERS
CREATE TABLE IF NOT EXISTS public.members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  nickname TEXT,
  photo_url TEXT,
  bio TEXT NOT NULL DEFAULT '',
  phone TEXT,
  email TEXT,
  status TEXT NOT NULL DEFAULT 'aktif' CHECK (status IN ('aktif', 'nonaktif')),
  joined_period TEXT NOT NULL DEFAULT '2025-2028',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. MEMBER ASSIGNMENTS (Mendukung struktur periode & pengarsipan)
CREATE TABLE IF NOT EXISTS public.member_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  position_id UUID NOT NULL REFERENCES public.positions(id) ON DELETE CASCADE,
  department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
  period TEXT NOT NULL DEFAULT '2025-2028',
  is_coordinator BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. PROGRAMS (Program Kerja)
CREATE TABLE IF NOT EXISTS public.programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  department_id UUID NOT NULL REFERENCES public.departments(id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  target_date DATE NOT NULL,
  end_date DATE,
  location TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'direncanakan' CHECK (status IN ('direncanakan', 'sedang_berjalan', 'selesai')),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  period TEXT NOT NULL DEFAULT '2025-2028',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. NEWS (Berita dan Pengumuman)
CREATE TABLE IF NOT EXISTS public.news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  thumbnail_url TEXT,
  author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL DEFAULT 'Tim Redaksi SEMAR',
  published_at DATE NOT NULL DEFAULT CURRENT_DATE,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. GALLERIES (Album Dokumentasi)
CREATE TABLE IF NOT EXISTS public.galleries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL CHECK (category IN (
    'pengabdian_masyarakat',
    'seni_dan_budaya',
    'olahraga',
    'kerohanian',
    'ekonomi_kreatif',
    'kegiatan_organisasi'
  )),
  year INT NOT NULL,
  event_date DATE NOT NULL,
  location TEXT NOT NULL,
  description TEXT NOT NULL,
  cover_url TEXT,
  department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. GALLERY MEDIA
CREATE TABLE IF NOT EXISTS public.gallery_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  gallery_id UUID NOT NULL REFERENCES public.galleries(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT NOT NULL DEFAULT '',
  sort_order INT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. EVENTS (Kalender Kegiatan)
CREATE TABLE IF NOT EXISTS public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_date DATE NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT,
  location TEXT NOT NULL,
  organizer TEXT NOT NULL,
  department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
  category TEXT NOT NULL DEFAULT 'Kegiatan Umum',
  is_highlighted BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. AUDIT LOGS
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  actor_name TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  details TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_departments_slug ON public.departments(slug);
CREATE INDEX IF NOT EXISTS idx_members_status ON public.members(status);
CREATE INDEX IF NOT EXISTS idx_member_assignments_period ON public.member_assignments(period, is_active);
CREATE INDEX IF NOT EXISTS idx_programs_department_status ON public.programs(department_id, status);
CREATE INDEX IF NOT EXISTS idx_news_slug ON public.news(slug);
CREATE INDEX IF NOT EXISTS idx_news_published ON public.news(is_published, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_galleries_category_year ON public.galleries(category, year DESC);
CREATE INDEX IF NOT EXISTS idx_events_date ON public.events(event_date ASC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON public.audit_logs(created_at DESC);

-- UPDATED_AT TRIGGERS
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'profiles', 'organization_profile', 'departments', 'positions',
    'members', 'member_assignments', 'programs', 'news',
    'galleries', 'gallery_media', 'events'
  ]
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS set_updated_at_%I ON public.%I;', tbl, tbl);
    EXECUTE format('CREATE TRIGGER set_updated_at_%I BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();', tbl, tbl);
  END LOOP;
END $$;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) & ROLE HELPERS
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS TEXT AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid() AND is_active = TRUE;
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND is_active = TRUE AND role IN ('super_admin', 'admin', 'editor')
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_admin_or_super()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND is_active = TRUE AND role IN ('super_admin', 'admin')
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.positions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.member_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.galleries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Public Read Policies
CREATE POLICY "Public can read organization_profile" ON public.organization_profile FOR SELECT USING (TRUE);
CREATE POLICY "Public can read active departments" ON public.departments FOR SELECT USING (is_active = TRUE OR public.is_staff());
CREATE POLICY "Public can read positions" ON public.positions FOR SELECT USING (TRUE);
CREATE POLICY "Public can read active members" ON public.members FOR SELECT USING (status = 'aktif' OR public.is_staff());
CREATE POLICY "Public can read active assignments" ON public.member_assignments FOR SELECT USING (is_active = TRUE OR public.is_staff());
CREATE POLICY "Public can read programs" ON public.programs FOR SELECT USING (TRUE);
CREATE POLICY "Public can read published news" ON public.news FOR SELECT USING (is_published = TRUE OR public.is_staff());
CREATE POLICY "Public can read galleries" ON public.galleries FOR SELECT USING (TRUE);
CREATE POLICY "Public can read gallery_media" ON public.gallery_media FOR SELECT USING (TRUE);
CREATE POLICY "Public can read events" ON public.events FOR SELECT USING (TRUE);

-- Profiles Policies
CREATE POLICY "Staff can view profiles" ON public.profiles FOR SELECT USING (public.is_staff() OR id = auth.uid());
CREATE POLICY "Super Admin can manage profiles" ON public.profiles FOR ALL USING (public.get_my_role() = 'super_admin');

-- Admin & Editor Write Policies
CREATE POLICY "Admin can manage organization_profile" ON public.organization_profile FOR ALL USING (public.is_admin_or_super());
CREATE POLICY "Admin can manage departments" ON public.departments FOR ALL USING (public.is_admin_or_super());
CREATE POLICY "Admin can manage positions" ON public.positions FOR ALL USING (public.is_admin_or_super());
CREATE POLICY "Admin can manage members" ON public.members FOR ALL USING (public.is_admin_or_super());
CREATE POLICY "Admin can manage member_assignments" ON public.member_assignments FOR ALL USING (public.is_admin_or_super());

-- Staff (Super Admin, Admin, Editor) can manage content tables
CREATE POLICY "Staff can manage programs" ON public.programs FOR ALL USING (public.is_staff());
CREATE POLICY "Staff can manage news" ON public.news FOR ALL USING (public.is_staff());
CREATE POLICY "Staff can manage galleries" ON public.galleries FOR ALL USING (public.is_staff());
CREATE POLICY "Staff can manage gallery_media" ON public.gallery_media FOR ALL USING (public.is_staff());
CREATE POLICY "Staff can manage events" ON public.events FOR ALL USING (public.is_staff());

-- Audit logs: Staff can insert & read
CREATE POLICY "Staff can read audit_logs" ON public.audit_logs FOR SELECT USING (public.is_staff());
CREATE POLICY "Staff can insert audit_logs" ON public.audit_logs FOR INSERT WITH CHECK (public.is_staff());

-- ============================================================================
-- STORAGE BUCKETS
-- ============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('profile-images', 'profile-images', TRUE),
  ('organization-assets', 'organization-assets', TRUE),
  ('news-images', 'news-images', TRUE),
  ('gallery-images', 'gallery-images', TRUE)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read storage" ON storage.objects FOR SELECT USING (bucket_id IN ('profile-images', 'organization-assets', 'news-images', 'gallery-images'));
CREATE POLICY "Staff upload storage" ON storage.objects FOR INSERT WITH CHECK (bucket_id IN ('profile-images', 'organization-assets', 'news-images', 'gallery-images') AND public.is_staff());
CREATE POLICY "Staff update storage" ON storage.objects FOR UPDATE USING (bucket_id IN ('profile-images', 'organization-assets', 'news-images', 'gallery-images') AND public.is_staff());
CREATE POLICY "Admin delete storage" ON storage.objects FOR DELETE USING (bucket_id IN ('profile-images', 'organization-assets', 'news-images', 'gallery-images') AND public.is_admin_or_super());
