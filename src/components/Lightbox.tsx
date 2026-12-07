"use client";

import Image from "next/image";
import { useCallback, useEffect } from "react";
import { IconArrowLeft, IconArrowRight, IconClose } from "./icons";
import type { GalleryImage } from "@/types";

interface Props {
  items: GalleryImage[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ items, index, onClose, onNavigate }: Props) {
  const item = items[index];

  const prev = useCallback(() => {
    if (!items.length) return;
    onNavigate((index - 1 + items.length) % items.length);
  }, [index, items.length, onNavigate]);

  const next = useCallback(() => {
    if (!items.length) return;
    onNavigate((index + 1) % items.length);
  }, [index, items.length, onNavigate]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, prev, next]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-forest-950/97 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sand-300/80">
          {index + 1} / {items.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vista ampliada"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-forest-900"
        >
          <IconClose className="h-5 w-5" />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center gap-2 px-2 sm:gap-4 sm:px-6" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={prev}
          aria-label="Fotografía anterior"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-forest-900"
        >
          <IconArrowLeft className="h-5 w-5" />
        </button>

        <div className="relative mx-auto flex h-full w-full max-w-5xl flex-col items-center justify-center">
          <div className="relative h-[62vh] w-full sm:h-[68vh]">
            <Image
              key={item.id}
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-contain"
              quality={88}
            />
          </div>
          <div className="mt-4 max-w-3xl px-2 text-center">
            <p className="font-display text-lg text-white sm:text-xl">{item.title}</p>
            <p className="mt-1.5 text-sm text-sand-300/80">
              {[item.place, item.country, item.date].filter(Boolean).join(" · ")}
            </p>
            {item.description && (
              <p className="mt-2 text-sm leading-relaxed text-sand-300/70">{item.description}</p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Fotografía siguiente"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-forest-900"
        >
          <IconArrowRight className="h-5 w-5" />
        </button>
      </div>

      <div className="px-4 py-4 text-center text-xs text-sand-300/60 sm:px-6">
        Usa las flechas del teclado para navegar · Esc para cerrar
      </div>
    </div>
  );
}
