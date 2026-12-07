import fs from "node:fs";
import path from "node:path";
import type { Content, GalleryImage, GuideProfile, SiteSettings, TripPackage } from "@/types";

const DATA_DIR = path.join(process.cwd(), "data");
const PACKAGES_DIR = path.join(DATA_DIR, "packages");

async function readJson<T>(file: string): Promise<T> {
  const raw = await fs.promises.readFile(file, "utf8");
  return JSON.parse(raw) as T;
}

async function readJsonIfExists<T>(file: string): Promise<T | null> {
  try {
    return await readJson<T>(file);
  } catch {
    return null;
  }
}

/**
 * Lee el contenido editable (data/*.json y data/packages/*.json).
 * revalidate=60: los cambios hechos desde el panel se reflejan en un minuto.
 */
export async function getContent(): Promise<Content> {
  const [settings, guide, gallery] = await Promise.all([
    readJson<SiteSettings>(path.join(DATA_DIR, "site.json")),
    readJson<GuideProfile>(path.join(DATA_DIR, "guide.json")),
    readJson<GalleryImage[]>(path.join(DATA_DIR, "gallery.json")),
  ]);

  let packages: TripPackage[] = [];
  try {
    const files = (await fs.promises.readdir(PACKAGES_DIR)).filter((f) => f.endsWith(".json"));
    const loaded = await Promise.all(
      files.map((f) => readJson<TripPackage>(path.join(PACKAGES_DIR, f))),
    );
    packages = loaded.sort((a, b) => a.name.localeCompare(b.name, "es"));
  } catch {
    packages = [];
  }

  const categories = Array.from(
    new Set(gallery.map((g) => g.category).filter(Boolean)),
  ).sort((a, b) => a.localeCompare(b, "es"));

  return { settings, guide, packages, gallery, galleryCategories: categories };
}

export async function getPackages(): Promise<TripPackage[]> {
  const c = await getContent();
  return c.packages.filter((p) => p.status === "published");
}

export async function getPackage(slug: string): Promise<TripPackage | null> {
  const c = await getContent();
  return c.packages.find((p) => p.slug === slug) ?? null;
}

export async function getMainPackage(): Promise<TripPackage | null> {
  const list = await getPackages();
  return list[0] ?? null;
}

export function formatDateLong(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const meses = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
  ];
  return `${d} de ${meses[m - 1]} de ${y}`;
}

export function formatDateShort(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${y}`;
}

export function getGalleryImage(id: string, gallery: GalleryImage[]): GalleryImage | undefined {
  return gallery.find((g) => g.id === id);
}
