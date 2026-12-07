import Image from "next/image";
import type { ReactNode } from "react";

interface Props {
  image: string;
  alt: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  height?: "md" | "lg";
  priority?: boolean;
}

/** Portada con fotografía panorámica, filtro oscuro y contenido legible. */
export default function PageHero({
  image,
  alt,
  eyebrow,
  title,
  description,
  children,
  height = "lg",
  priority = false,
}: Props) {
  const h = height === "lg" ? "min-h-[68vh] sm:min-h-[76vh]" : "min-h-[46vh] sm:min-h-[52vh]";

  return (
    <section className={`relative isolate flex items-end overflow-hidden ${h}`}>
      <Image
        src={image}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 640px) 100vw, 33vw"
        className="object-cover"
        quality={82}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/92 via-forest-950/55 to-forest-950/35" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,transparent_20%,rgba(10,26,17,0.55)_100%)]" />

      <div className="container-page relative z-10 pb-14 pt-32 sm:pb-20 sm:pt-40">
        {eyebrow && (
          <p className="eyebrow text-olive-400">
            <span className="h-px w-8 bg-olive-400/70" />
            {eyebrow}
          </p>
        )}
        <h1 className="display-title mt-4 max-w-4xl text-4xl text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-sand-200/90 sm:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
