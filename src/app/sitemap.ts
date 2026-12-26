import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { getPackages } from "@/lib/content";

const SITE_URL = "https://viajandowild.cl";
const DATA_DIR = path.join(process.cwd(), "data");
const PACKAGES_DIR = path.join(DATA_DIR, "packages");

export const revalidate = 60;

/**
 * Fecha de modificación real del contenido (mtime de los JSON en data/).
 * Evita el `new Date()` en cada build, que Google ignora como señal de frescura.
 */
async function contentLastModified(files: string[]): Promise<Date | undefined> {
  const dates = await Promise.all(
    files.map((f) =>
      fs.promises.stat(f).then((s) => s.mtime).catch(() => null),
    ),
  );
  const valid = dates.filter((d): d is Date => d !== null);
  if (valid.length === 0) return undefined;
  return new Date(Math.max(...valid.map((d) => d.getTime())));
}

async function packageFiles(): Promise<string[]> {
  try {
    const files = await fs.promises.readdir(PACKAGES_DIR);
    return files.filter((f) => f.endsWith(".json")).map((f) => path.join(PACKAGES_DIR, f));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pkgs = await getPackages();
  const pkgFiles = await packageFiles();

  // Rutas estáticas: dependen de site.json, guide.json y gallery.json.
  const staticLastModified = await contentLastModified(
    ["site.json", "guide.json", "gallery.json"].map((f) => path.join(DATA_DIR, f)),
  );

  // Cada paquete depende de su propio JSON.
  const lastModifiedBySlug = new Map<string, Date | undefined>();
  await Promise.all(
    pkgFiles.map(async (file) => {
      try {
        const raw = await fs.promises.readFile(file, "utf8");
        const slug = (JSON.parse(raw) as { slug?: string }).slug;
        if (slug) lastModifiedBySlug.set(slug, await contentLastModified([file]));
      } catch {
        // JSON ilegible: se omite el lastmod de esas rutas.
      }
    }),
  );

  const staticRoutes: MetadataRoute.Sitemap = (
    [
      { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
      { url: `${SITE_URL}/viajes`, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/sobre-el-guia`, changeFrequency: "monthly", priority: 0.7 },
      { url: `${SITE_URL}/galeria`, changeFrequency: "weekly", priority: 0.7 },
      { url: `${SITE_URL}/contacto`, changeFrequency: "monthly", priority: 0.8 },
    ] satisfies MetadataRoute.Sitemap
  ).map((r) => (staticLastModified ? { ...r, lastModified: staticLastModified } : r));

  const packageRoutes: MetadataRoute.Sitemap = pkgs.flatMap((pkg) => {
    const lastModified = lastModifiedBySlug.get(pkg.slug);
    const withMod = (r: MetadataRoute.Sitemap[number]) =>
      lastModified ? { ...r, lastModified } : r;

    return [
      withMod({
        url: `${SITE_URL}/viajes/${pkg.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.9,
      }),
      withMod({
        url: `${SITE_URL}/viajes/${pkg.slug}/itinerario`,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }),
      ...pkg.days.map((d) =>
        withMod({
          url: `${SITE_URL}/viajes/${pkg.slug}/itinerario/${d.id}`,
          changeFrequency: "weekly" as const,
          priority: 0.6,
        }),
      ),
    ];
  });

  return [...staticRoutes, ...packageRoutes];
}
