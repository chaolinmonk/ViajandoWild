import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import RouteMap from "@/components/RouteMap";
import ItineraryTimeline from "@/components/ItineraryTimeline";
import JsonLd from "@/components/JsonLd";
import {
  IconArrowRight,
  IconBed,
  IconCheck,
  IconClose,
  IconCompass,
  IconCulture,
  IconMountain,
  IconPlane,
  IconPrivate,
  IconSafari,
} from "@/components/icons";
import { getContent, getPackage, formatDateLong } from "@/lib/content";
import { waLink, WA_MESSAGES } from "@/lib/whatsapp";

export const revalidate = 60;

const SITE_URL = "https://viajandowild.cl";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackage(slug);
  if (!pkg) return { title: "Viaje no encontrado" };

  return {
    title: `${pkg.name} · ${pkg.duration} por Sudáfrica`,
    description: `${pkg.subtitle} Recorrido privado de ${pkg.duration} entre ${pkg.startCity} y ${pkg.endCity}, con guía en español.`,
    alternates: { canonical: `/viajes/${pkg.slug}` },
    openGraph: {
      title: `${pkg.name} | ViajandoWild`,
      description: pkg.subtitle,
      images: [{ url: pkg.heroImage, alt: pkg.heroAlt }],
    },
  };
}

function HighlightIcon({ name }: { name: string }) {
  const cls = "h-6 w-6";
  switch (name) {
    case "safari":
      return <IconSafari className={cls} />;
    case "nature":
      return <IconMountain className={cls} />;
    case "culture":
      return <IconCulture className={cls} />;
    case "private":
      return <IconPrivate className={cls} />;
    case "plane":
      return <IconPlane className={cls} />;
    default:
      return <IconCompass className={cls} />;
  }
}

export default async function PaquetePage({ params }: Props) {
  const { slug } = await params;
  const pkg = await getPackage(slug);
  if (!pkg || pkg.status !== "published") notFound();

  const content = await getContent();
  const { settings, gallery } = content;
  const wa = waLink(WA_MESSAGES.package(pkg.name, pkg.duration), settings.whatsappNumber);
  const waItinerary = waLink(WA_MESSAGES.itinerary(pkg.name), settings.whatsappNumber);

  const pkgGallery = pkg.gallery
    .map((id) => gallery.find((g) => g.id === id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g))
    .slice(0, 6);

  const indicators = [
    { label: "Duración", value: pkg.duration },
    { label: "Tipo de viaje", value: "Privado" },
    { label: "Guía", value: "En español" },
    { label: "Transporte", value: "Aéreo y terrestre" },
    { label: "Inicio", value: pkg.startCity },
    { label: "Final", value: pkg.endCity },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Viajes", item: `${SITE_URL}/viajes` },
            { "@type": "ListItem", position: 3, name: pkg.name, item: `${SITE_URL}/viajes/${pkg.slug}` },
          ],
        }}
      />
      <PageHero
        image={pkg.heroImage}
        alt={pkg.heroAlt}
        eyebrow={pkg.eyebrow}
        title={pkg.name}
        description={pkg.subtitle}
        priority
      >
        <Link href={`/viajes/${pkg.slug}/itinerario`} className="btn-light group">
          Ver itinerario día por día
          <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
          Consultar por WhatsApp
        </a>
      </PageHero>

      {/* Indicadores */}
      <section className="border-b border-forest-800/10 bg-cream">
        <div className="container-page grid grid-cols-2 gap-x-6 gap-y-7 py-9 sm:grid-cols-3 lg:grid-cols-6">
          {indicators.map((it, i) => (
            <Reveal key={it.label} delay={i * 50}>
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-olive-600">
                  {it.label}
                </p>
                <p className="mt-1.5 font-display text-lg text-forest-900">{it.value}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Introducción */}
      <section className="section bg-cream">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="El viaje" title="Un recorrido por lo más destacado de Sudáfrica" />
            <div className="prose-balance mt-6 text-base leading-relaxed text-ink-soft sm:text-lg">
              {pkg.intro.map((p, i) => (
                <Reveal key={i} delay={i * 70}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={140}>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {pkg.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="rounded-2xl border border-forest-800/10 bg-white p-5 transition hover:border-forest-700/30 hover:shadow-soft"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-sand-200 text-forest-700">
                      <HighlightIcon name={h.icon} />
                    </span>
                    <h3 className="mt-4 font-display text-lg text-forest-900">{h.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{h.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-5">
            <Reveal>
              <div className="rounded-3xl border border-forest-800/10 bg-sand-100 p-7">
                <p className="eyebrow text-olive-600">
                  <span className="h-px w-8 bg-olive-600/60" />
                  Fechas del recorrido
                </p>
                <p className="mt-4 font-display text-2xl text-forest-900">
                  {formatDateLong(pkg.startDate)}
                </p>
                <p className="my-2 text-sm text-ink-soft">al</p>
                <p className="font-display text-2xl text-forest-900">{formatDateLong(pkg.endDate)}</p>

                <dl className="mt-7 space-y-4 border-t border-forest-800/10 pt-6 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-soft">Precio</dt>
                    <dd className="text-right font-semibold text-forest-900">
                      {settings.priceStatus === "published"
                        ? "Consultar"
                        : "Solicitar cotización personalizada"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-soft">Disponibilidad</dt>
                    <dd className="text-right font-semibold text-forest-900">Bajo consulta</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-soft">Idioma del guía</dt>
                    <dd className="text-right font-semibold text-forest-900">{pkg.guideLanguage}</dd>
                  </div>
                </dl>

                <p className="mt-5 text-xs leading-relaxed text-ink-soft">{settings.priceNote}</p>

                <div className="mt-6 flex flex-col gap-3">
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                    Solicitar cotización personalizada
                  </a>
                  <Link href={`/viajes/${pkg.slug}/itinerario`} className="btn-outline w-full">
                    Explorar itinerario
                  </Link>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Resumen del recorrido + mapa */}
      <section className="section bg-sand-100">
        <div className="container-page">
          <SectionHeading
            eyebrow="Resumen del recorrido"
            title="De Ciudad del Cabo a Johannesburgo"
            description="Seis paradas principales conectadas por tierra y por aire, siguiendo el orden del itinerario."
            align="center"
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <RouteMap stops={pkg.route} />
            </Reveal>

            <Reveal delay={90} className="lg:col-span-5">
              <ol className="space-y-4">
                {pkg.route.map((stop, i) => (
                  <li
                    key={stop.name}
                    className="group rounded-2xl border border-forest-800/10 bg-white p-5 transition hover:border-forest-700/30 hover:shadow-soft"
                  >
                    <div className="flex items-start gap-4">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest-800 font-display text-sm text-sand-100">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-display text-lg text-forest-900">{stop.name}</p>
                        {stop.description && (
                          <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                            {stop.description}
                          </p>
                        )}
                        <p className="mt-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-olive-600">
                          {stop.lat.toFixed(3)}, {stop.lng.toFixed(3)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-xs leading-relaxed text-ink-soft">
                El mapa es ilustrativo: muestra la posición geográfica real de cada parada, sin
                representar distancias, tiempos ni tramos exactos de la ruta.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Itinerario completo */}
      <section className="section bg-cream">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Itinerario completo"
              title={`${pkg.days.length} días, jornada a jornada`}
              description="Cada día incluye fecha, destino, actividades, alojamiento y las comidas indicadas en el itinerario."
            />
            <Reveal className="flex shrink-0 flex-wrap gap-3">
              <Link href={`/viajes/${pkg.slug}/itinerario`} className="btn-outline group">
                Ver itinerario detallado
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={waItinerary}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Consultar el itinerario
              </a>
            </Reveal>
          </div>

          <div className="mt-12">
            <ItineraryTimeline days={pkg.days} packageSlug={pkg.slug} />
          </div>
        </div>
      </section>

      {/* Alojamientos */}
      <section className="section bg-sand-100">
        <div className="container-page">
          <SectionHeading
            eyebrow="Alojamientos"
            title="Hoteles y lodges del recorrido"
            description="Nombres indicados en el documento del viaje. Los alojamientos marcados como «por confirmar» pueden variar según disponibilidad."
          />

          <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pkg.hotels.map((h, i) => (
              <Reveal key={h.id} delay={i * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-48px_rgba(14,36,23,0.8)] transition hover:-translate-y-1 hover:shadow-soft">
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand-300">
                    <Image
                      src={h.image}
                      alt={h.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    {h.pending && (
                      <span className="absolute right-3 top-3 rounded-full bg-earth-500/95 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white">
                        Por confirmar
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-olive-600">
                      {h.city}
                    </p>
                    <h3 className="mt-2 font-display text-xl text-forest-900">{h.name}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{h.description}</p>

                    {h.services.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2 border-t border-forest-800/10 pt-4">
                        {h.services.map((s) => (
                          <li
                            key={s}
                            className="flex items-center gap-1.5 rounded-full bg-sand-200 px-3 py-1.5 text-[0.7rem] font-medium text-earth-700"
                          >
                            <IconBed className="h-3.5 w-3.5" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    )}

                    {h.pendingNote && (
                      <p className="mt-4 rounded-xl bg-sand-100 p-3 text-[0.72rem] leading-relaxed text-earth-600">
                        {h.pendingNote}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Incluye / No incluye */}
      <section className="section bg-cream">
        <div className="container-page grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal>
            <div className="h-full rounded-3xl border border-forest-800/10 bg-white p-7 sm:p-9">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-forest-800 text-sand-100">
                <IconCheck className="h-6 w-6" />
              </span>
              <h2 className="display-title mt-5 text-2xl text-forest-900 sm:text-3xl">
                El viaje incluye
              </h2>
              <ul className="mt-6 space-y-3.5">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                    <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-olive-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="h-full rounded-3xl border border-earth-500/25 bg-sand-100 p-7 sm:p-9">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-earth-500 text-white">
                <IconClose className="h-6 w-6" />
              </span>
              <h2 className="display-title mt-5 text-2xl text-forest-900 sm:text-3xl">
                No está incluido
              </h2>
              <ul className="mt-6 space-y-3.5">
                {pkg.excludes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                    <IconClose className="mt-0.5 h-4 w-4 shrink-0 text-earth-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-7 rounded-xl bg-white p-4 text-xs leading-relaxed text-ink-soft">
                Información del paquete descrita en el documento del viaje, sujeta a confirmación
                antes de publicar condiciones comerciales.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Fotografías del viaje */}
      {pkgGallery.length > 0 && (
        <section className="section bg-sand-100">
          <div className="container-page">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading eyebrow="Fotografías" title="Así se ve este recorrido" />
              <Reveal className="shrink-0">
                <Link href="/galeria" className="btn-outline group">
                  Ver todas las fotografías
                  <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
              {pkgGallery.map((img, i) => (
                <Reveal key={img.id} delay={i * 50}>
                  <Link
                    href="/galeria"
                    className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-sand-300"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-950/85 to-transparent p-4 text-sm font-semibold text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      {img.title}
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <WhatsAppCTA
        url={wa}
        title="¿Te gustaría vivir este recorrido?"
        text="Cuéntanos tus fechas y cuántos viajan, y preparamos una cotización personalizada del viaje."
        label="Hablar por WhatsApp"
      />
    </>
  );
}
