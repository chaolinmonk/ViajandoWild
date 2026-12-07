"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Lightbox from "./Lightbox";
import { IconSearch, IconClose } from "./icons";
import type { GalleryImage } from "@/types";

interface Props {
  images: GalleryImage[];
  categories: string[];
}

const PAGE_SIZE = 12;

function normalize(s: string): string {
  return (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function GalleryExplorer({ images, categories }: Props) {
  const [query, setQuery] = useState("");
  const [activeCategories, setActiveCategories] = useState<string[]>([]);
  const [place, setPlace] = useState("");
  const [tag, setTag] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const places = useMemo(
    () => Array.from(new Set(images.map((i) => i.place).filter(Boolean))).sort(),
    [images],
  );
  const tags = useMemo(
    () => Array.from(new Set(images.flatMap((i) => i.tags || []))).sort(),
    [images],
  );

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return images.filter((img) => {
      if (activeCategories.length && !activeCategories.includes(img.category)) return false;
      if (place && img.place !== place) return false;
      if (tag && !(img.tags || []).includes(tag)) return false;
      if (!q) return true;
      const haystack = normalize(
        [img.title, img.place, img.country, img.date, img.category, (img.tags || []).join(" "), img.description || ""].join(" "),
      );
      return haystack.includes(q);
    });
  }, [images, query, activeCategories, place, tag]);

  const hasFilters = Boolean(query || activeCategories.length || place || tag);
  const shown = filtered.slice(0, visible);

  const toggleCategory = (c: string) => {
    setActiveCategories((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
    setVisible(PAGE_SIZE);
  };

  const clearAll = () => {
    setQuery("");
    setActiveCategories([]);
    setPlace("");
    setTag("");
    setVisible(PAGE_SIZE);
  };

  return (
    <div>
      {/* Buscador y filtros */}
      <div className="rounded-3xl border border-forest-800/10 bg-white p-5 shadow-[0_24px_60px_-48px_rgba(14,36,23,0.7)] sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Buscar fotografías</span>
            <IconSearch className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-olive-600" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisible(PAGE_SIZE);
              }}
              placeholder="Buscar por lugar, destino, fecha, nombre o categoría…"
              className="w-full rounded-full border border-forest-800/15 bg-cream py-3.5 pl-12 pr-4 text-sm text-ink outline-none transition placeholder:text-ink-soft/60 focus:border-forest-700"
            />
          </label>

          <div className="flex flex-wrap gap-3">
            <label className="relative">
              <span className="sr-only">Filtrar por lugar</span>
              <select
                value={place}
                onChange={(e) => {
                  setPlace(e.target.value);
                  setVisible(PAGE_SIZE);
                }}
                className="appearance-none rounded-full border border-forest-800/15 bg-cream px-5 py-3.5 pr-9 text-sm text-ink outline-none focus:border-forest-700"
              >
                <option value="">Todos los lugares</option>
                {places.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-olive-600">
                ▾
              </span>
            </label>

            <label className="relative">
              <span className="sr-only">Filtrar por etiqueta</span>
              <select
                value={tag}
                onChange={(e) => {
                  setTag(e.target.value);
                  setVisible(PAGE_SIZE);
                }}
                className="appearance-none rounded-full border border-forest-800/15 bg-cream px-5 py-3.5 pr-9 text-sm text-ink outline-none focus:border-forest-700"
              >
                <option value="">Todas las etiquetas</option>
                {tags.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-olive-600">
                ▾
              </span>
            </label>

            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-2 rounded-full border border-forest-800/20 px-5 py-3.5 text-sm font-semibold text-forest-800 transition hover:bg-forest-800 hover:text-sand-100"
              >
                <IconClose className="h-4 w-4" />
                Limpiar filtros
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {categories.map((c) => {
            const active = activeCategories.includes(c);
            return (
              <button
                key={c}
                type="button"
                onClick={() => toggleCategory(c)}
                aria-pressed={active}
                className={`rounded-full px-4 py-2 text-[0.78rem] font-semibold tracking-wide transition ${
                  active
                    ? "bg-forest-800 text-sand-100"
                    : "bg-sand-200 text-earth-700 hover:bg-sand-300"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-soft" aria-live="polite">
        {filtered.length} fotografía{filtered.length === 1 ? "" : "s"}
        {hasFilters ? " con los filtros aplicados" : " en la galería"}
      </p>

      {/* Mosaico editorial */}
      {shown.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-forest-800/20 bg-sand-100 p-12 text-center">
          <p className="font-display text-xl text-forest-900">No encontramos fotografías</p>
          <p className="mt-2 text-sm text-ink-soft">Prueba con otros términos o limpia los filtros.</p>
          <button type="button" onClick={clearAll} className="btn-outline mt-6">
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {shown.map((img, i) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setLightbox(i)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-sand-200 text-left break-inside-avoid shadow-[0_20px_50px_-40px_rgba(14,36,23,0.8)]"
              aria-label={`Ampliar ${img.title}`}
            >
              <div
                className={`relative w-full ${i % 5 === 0 ? "aspect-[4/5]" : i % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  loading={i < 3 ? "eager" : "lazy"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="font-display text-lg leading-tight text-white">{img.title}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-sand-300/85">
                  {[img.place, img.date].filter(Boolean).join(" · ")}
                </p>
              </div>
              <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-forest-800">
                {img.category}
              </span>
            </button>
          ))}
        </div>
      )}

      {filtered.length > visible && (
        <div className="mt-10 flex justify-center">
          <button type="button" className="btn-outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
            Cargar más fotografías
          </button>
        </div>
      )}

      {lightbox !== null && (
        <Lightbox
          items={filtered}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onNavigate={(i) => setLightbox(i)}
        />
      )}
    </div>
  );
}
