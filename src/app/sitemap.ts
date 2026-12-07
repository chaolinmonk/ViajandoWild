import type { MetadataRoute } from "next";
import { getContent, getPackages } from "@/lib/content";

const SITE_URL = "https://viajandowild.cl";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [content, packages] = await Promise.all([getContent(), getPackages()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/viajes`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/itinerario`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/sobre-el-guia`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/galeria`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/contacto`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];

  const packageRoutes: MetadataRoute.Sitemap = packages.flatMap((pkg) => [
    {
      url: `${SITE_URL}/viajes/${pkg.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/viajes/${pkg.slug}/itinerario`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...pkg.days.map((d) => ({
      url: `${SITE_URL}/viajes/${pkg.slug}/itinerario/${d.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ]);

  // silenciar el uso de content si en el futuro se añaden más secciones
  void content;

  return [...staticRoutes, ...packageRoutes];
}
