import type { MetadataRoute } from "next";
import { getDepartments, getGalleries, getNews } from "@/lib/services/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://karangtarunasemar.id";

  const [departments, news, galleries] = await Promise.all([
    getDepartments(),
    getNews(),
    getGalleries(),
  ]);

  const staticRoutes = [
    "",
    "/profil",
    "/struktur-organisasi",
    "/bidang",
    "/program-kerja",
    "/galeri",
    "/berita",
    "/kalender",
    "/kontak",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const deptRoutes = departments.map((d) => ({
    url: `${baseUrl}/bidang/${d.slug}`,
    lastModified: new Date(d.updated_at),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const newsRoutes = news.map((n) => ({
    url: `${baseUrl}/berita/${n.slug}`,
    lastModified: new Date(n.updated_at),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const galleryRoutes = galleries.map((g) => ({
    url: `${baseUrl}/galeri/${g.slug}`,
    lastModified: new Date(g.updated_at),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...deptRoutes, ...newsRoutes, ...galleryRoutes];
}
