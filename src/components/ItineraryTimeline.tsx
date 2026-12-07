import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { IconArrowRight, IconCalendar, IconPin } from "./icons";
import type { TripDay } from "@/types";

interface Props {
  days: TripDay[];
  packageSlug: string;
  compact?: boolean;
}

/** Línea de tiempo del itinerario: una tarjeta por día con enlace al detalle. */
export default function ItineraryTimeline({ days, packageSlug, compact = false }: Props) {
  return (
    <ol className="relative">
      {/* Línea vertical de la ruta */}
      <span
        aria-hidden
        className="absolute left-[1.4rem] top-4 bottom-4 w-px bg-gradient-to-b from-forest-700/40 via-olive-500/40 to-transparent sm:left-[2.1rem]"
      />

      {days.map((d, i) => (
        <Reveal key={d.id} delay={Math.min(i * 45, 260)} as="li">
          <article className="group relative pl-12 sm:pl-20">
            {/* Marcador del día */}
            <span className="absolute left-0 top-4 grid h-11 w-11 place-items-center rounded-full border border-forest-800/20 bg-cream font-display text-sm font-semibold text-forest-800 transition-colors duration-500 group-hover:border-forest-800 group-hover:bg-forest-800 group-hover:text-sand-100 sm:left-2 sm:h-14 sm:w-14 sm:text-base">
              {d.day}
            </span>

            <div
              className={`mb-10 overflow-hidden rounded-3xl border border-forest-800/10 bg-white transition-all duration-500 hover:shadow-soft ${
                compact ? "" : "sm:grid sm:grid-cols-12"
              }`}
            >
              <div
                className={`relative ${compact ? "aspect-[16/9]" : "aspect-[16/10] sm:col-span-4 sm:aspect-auto sm:min-h-[15rem]"}`}
              >
                <Image
                  src={d.heroImage}
                  alt={d.heroAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  loading={i < 2 ? "eager" : "lazy"}
                />
              </div>

              <div className={`p-6 sm:p-8 ${compact ? "" : "sm:col-span-8"}`}>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-olive-600">
                  <span className="flex items-center gap-1.5">
                    <IconCalendar className="h-3.5 w-3.5" />
                    {d.dateLabel}
                  </span>
                  <span className="flex items-center gap-1.5 text-earth-600">
                    <IconPin className="h-3.5 w-3.5" />
                    {d.destination}
                  </span>
                </div>

                <h3 className="display-title mt-3 text-2xl text-forest-900 sm:text-[1.7rem]">
                  {d.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{d.summary}</p>

                {d.activities.length > 0 && !compact && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {d.activities.slice(0, 4).map((a) => (
                      <li
                        key={a}
                        className="rounded-full bg-sand-200 px-3 py-1.5 text-[0.72rem] font-medium text-earth-700"
                      >
                        {a}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/viajes/${packageSlug}/itinerario/${d.id}`}
                    className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-forest-800 underline-offset-4 transition hover:underline"
                  >
                    Ver detalles del día {d.day}
                    <IconArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                  {d.lodgingPending && (
                    <span className="rounded-full border border-earth-500/40 bg-sand-100 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-earth-600">
                      Alojamiento por confirmar
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </ol>
  );
}
