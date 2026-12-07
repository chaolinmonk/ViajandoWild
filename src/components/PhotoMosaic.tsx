"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";
import type { GalleryImage } from "@/types";

interface Props {
  images: GalleryImage[];
  className?: string;
}

/** Mosaico de fotos destacadas con vista ampliada y navegación. */
export default function PhotoMosaic({ images, className = "" }: Props) {
  const [index, setIndex] = useState<number | null>(null);

  if (images.length === 0) return null;

  return (
    <>
      <div className={`grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 ${className}`}>
        {images.map((img, i) => (
          <Reveal
            key={img.id}
            delay={i * 60}
            className={i === 0 || i === 3 ? "lg:row-span-2" : ""}
          >
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block h-full w-full overflow-hidden rounded-2xl bg-sand-200"
              aria-label={`Ampliar ${img.title}`}
            >
              <div
                className={`relative w-full ${
                  i === 0 || i === 3
                    ? "h-64 lg:h-full lg:min-h-[26rem]"
                    : "h-44 sm:h-52 lg:h-[12.5rem]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-forest-950/0 transition-colors duration-500 group-hover:bg-forest-950/45" />
                <span className="absolute bottom-3 left-3 translate-y-2 text-xs font-semibold uppercase tracking-[0.16em] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {img.title}
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {index !== null && (
        <Lightbox
          items={images}
          index={index}
          onClose={() => setIndex(null)}
          onNavigate={(i) => setIndex(i)}
        />
      )}
    </>
  );
}
