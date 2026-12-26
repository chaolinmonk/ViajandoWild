import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import PhotoMosaic from "@/components/PhotoMosaic";
import {
  IconArrowLeft,
  IconArrowRight,
  IconBed,
  IconCalendar,
  IconCheck,
  IconMeal,
  IconPin,
  IconPrivate,
} from "@/components/icons";
import { getContent, getPackage, formatDateLong } from "@/lib/content";
import { waLink, WA_MESSAGES } from "@/lib/whatsapp";
import JsonLd from "@/components/JsonLd";
import type { GalleryImage } from "@/types";

export const revalidate = 60;

const SITE_URL = "https://viajandowild.cl";

interface Props {
  params: Promise<{ slug: string; day: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, day } = await params;
  const pkg = await getPackage(slug);
  const d = pkg?.days.find((x) => x.id === day);
  if (!pkg || !d) return { title: "Día no encontrado" };

  return {
    title: `Día ${d.day} · ${d.destination} — ${pkg.name}`,
    description: `${d.dateLabel}. ${d.summary}`,
    alternates: { canonical: `/viajes/${pkg.slug}/itinerario/${d.id}` },
    openGraph: {
      title: `Día ${d.day}: ${d.title}`,
      description: d.summary,
      images: [{ url: d.heroImage, alt: d.heroAlt }],
    },
  };
}

export async function generateStaticParams({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const pkg = await getPackage(slug);
  if (!pkg) return [];
  return pkg.days.map((d) => ({ slug, day: d.id }));
}

export default async function DiaPage({ params }: Props) {
  const { slug, day } = await params;
  const pkg = await getPackage(slug);
  if (!pkg) notFound();
  const d = pkg.days.find((x) => x.id === day);
  if (!d) notFound();

  const content = await getContent();
  const { settings, gallery } = content;
  const wa = waLink(WA_MESSAGES.day(d.day, d.destination), settings.whatsappNumber);

  const prev = pkg.days.find((x) => x.day === d.day - 1);
  const next = pkg.days.find((x) => x.day === d.day + 1);

  const dayGallery: GalleryImage[] = (d.gallery || []).map((g, i) => ({
    id: `${d.id}-${i}`,
    src: g.src,
    alt: g.alt,
    title: g.caption || d.destination,
    place: d.destination,
    country: "Sudáfrica",
    date: d.date,
    category: "Experiencias del guía",
    tags: [d.destination, pkg.name],
    description: g.caption,
  }));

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
            { "@type": "ListItem", position: 4, name: "Itinerario", item: `${SITE_URL}/viajes/${pkg.slug}/itinerario` },
            { "@type": "ListItem", position: 5, name: `Día ${d.day}`, item: `${SITE_URL}/viajes/${pkg.slug}/itinerario/${d.id}` },
          ],
        }}
      />
      <PageHero
        image={d.heroImage}
        alt={d.heroAlt}
        eyebrow={`Día ${d.day} de ${pkg.days.length} · ${d.dateLabel}`}
        title={d.title}
        description={d.summary}
        height="md"
        priority
      >
        <Link href={`/viajes/${pkg.slug}/itinerario`} className="btn-light">
          Ver itinerario completo
        </Link>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
          Consultar este día
        </a>
      </PageHero>

      {/* Miga de pan + destino */}
      <section className="border-b border-forest-800/10 bg-cream">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 py-5 text-sm">
          <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-2 text-ink-soft">
            <Link href="/" className="hover:text-forest-800">
              Inicio
            </Link>
            <span aria-hidden>/</span>
            <Link href={`/viajes/${pkg.slug}`} className="hover:text-forest-800">
              {pkg.name}
            </Link>
            <span aria-hidden>/</span>
            <Link href={`/viajes/${pkg.slug}/itinerario`} className="hover:text-forest-800">
              Itinerario
            </Link>
            <span aria-hidden>/</span>
            <span className="font-semibold text-forest-800">Día {d.day}</span>
          </nav>
          <p className="flex items-center gap-2 font-medium text-forest-900">
            <IconPin className="h-4 w-4 text-olive-600" />
            {d.destination}
          </p>
        </div>
      </section>

      {/* Descripción + datos */}
      <section className="section bg-cream">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-olive-600">
                <span className="h-px w-8 bg-olive-600/60" />
                La experiencia
              </p>
              <h2 className="display-title mt-4 text-3xl text-forest-900 sm:text-4xl">
                {d.destination}
              </h2>
            </Reveal>

            <div className="prose-balance mt-6 text-base leading-relaxed text-ink-soft sm:text-lg">
              {d.description.map((p, i) => (
                <Reveal key={i} delay={i * 60}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            {d.activities.length > 0 && (
              <Reveal delay={120}>
                <div className="mt-9">
                  <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-olive-600">
                    Actividades del día
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {d.activities.map((a) => (
                      <li
                        key={a}
                        className="flex items-start gap-3 rounded-xl border border-forest-800/10 bg-white p-4 text-sm text-forest-900"
                      >
                        <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-olive-600" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {d.notes && d.notes.length > 0 && (
              <Reveal delay={160}>
                <div className="mt-8 rounded-2xl border border-earth-500/30 bg-sand-100 p-5">
                  <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-earth-600">
                    Información adicional
                  </p>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-earth-700">
                    {d.notes.map((n) => (
                      <li key={n}>• {n}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>

          {/* Ficha del día */}
          <aside className="lg:col-span-5">
            <Reveal>
              <div className="rounded-3xl border border-forest-800/10 bg-white p-7 shadow-[0_30px_70px_-60px_rgba(14,36,23,0.9)]">
                <div className="flex items-center justify-between border-b border-forest-800/10 pb-5">
                  <div>
                    <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-olive-600">
                      Día {d.day}
                    </p>
                    <p className="mt-1 font-display text-xl text-forest-900">{d.dateLabel}</p>
                  </div>
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-forest-800 font-display text-lg text-sand-100">
                    {d.day}
                  </span>
                </div>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex gap-3">
                    <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-olive-600" />
                    <div>
                      <dt className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-olive-600">
                        Destino
                      </dt>
                      <dd className="mt-1 font-medium text-forest-900">{d.destination}</dd>
                    </div>
                  </div>

                  {d.lodging && (
                    <div className="flex gap-3">
                      <IconBed className="mt-0.5 h-4 w-4 shrink-0 text-olive-600" />
                      <div>
                        <dt className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-olive-600">
                          Alojamiento
                        </dt>
                        <dd className="mt-1 font-medium text-forest-900">
                          {d.lodging}
                          {d.lodgingPending && (
                            <span className="ml-2 rounded-full bg-sand-200 px-2.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-earth-600">
                              por confirmar
                            </span>
                          )}
                        </dd>
                      </div>
                    </div>
                  )}

                  {d.meals.length > 0 && (
                    <div className="flex gap-3">
                      <IconMeal className="mt-0.5 h-4 w-4 shrink-0 text-olive-600" />
                      <div>
                        <dt className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-olive-600">
                          Comidas
                        </dt>
                        <dd className="mt-1 space-y-1 text-forest-900">
                          {d.meals.map((m) => (
                            <span key={m} className="block font-medium">
                              {m}
                            </span>
                          ))}
                        </dd>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <IconPrivate className="mt-0.5 h-4 w-4 shrink-0 text-olive-600" />
                    <div>
                      <dt className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-olive-600">
                        Transporte
                      </dt>
                      <dd className="mt-1 font-medium text-forest-900">{d.transport}</dd>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <IconCalendar className="mt-0.5 h-4 w-4 shrink-0 text-olive-600" />
                    <div>
                      <dt className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-olive-600">
                        Fecha
                      </dt>
                      <dd className="mt-1 font-medium text-forest-900">{formatDateLong(d.date)}</dd>
                    </div>
                  </div>
                </dl>

                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-7 w-full"
                >
                  Consultar el día {d.day} por WhatsApp
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Galería del día */}
      {dayGallery.length > 0 && (
        <section className="section bg-sand-100">
          <div className="container-page">
            <SectionHeading
              eyebrow="Galería del día"
              title={`Fotografías de ${d.destination}`}
              description="Imágenes representativas de la jornada. Haz clic para ampliar."
            />
            <div className="mt-10">
              <PhotoMosaic images={dayGallery} />
            </div>
          </div>
        </section>
      )}

      {/* Navegación entre días */}
      <section className="border-t border-forest-800/10 bg-cream">
        <div className="container-page flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          {prev ? (
            <Link
              href={`/viajes/${pkg.slug}/itinerario/${prev.id}`}
              className="group flex items-center gap-3 text-sm font-semibold text-forest-800"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full border border-forest-800/20 transition group-hover:bg-forest-800 group-hover:text-sand-100">
                <IconArrowLeft className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-[0.6rem] uppercase tracking-[0.18em] text-olive-600">
                  Día anterior
                </span>
                Día {prev.day} · {prev.destination}
              </span>
            </Link>
          ) : (
            <span />
          )}

          {next ? (
            <Link
              href={`/viajes/${pkg.slug}/itinerario/${next.id}`}
              className="group flex items-center gap-3 text-right text-sm font-semibold text-forest-800"
            >
              <span>
                <span className="block text-[0.6rem] uppercase tracking-[0.18em] text-olive-600">
                  Siguiente día
                </span>
                Día {next.day} · {next.destination}
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-full border border-forest-800/20 transition group-hover:bg-forest-800 group-hover:text-sand-100">
                <IconArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ) : (
            <Link
              href={`/viajes/${pkg.slug}`}
              className="group flex items-center gap-3 text-sm font-semibold text-forest-800"
            >
              <span>
                <span className="block text-[0.6rem] uppercase tracking-[0.18em] text-olive-600">
                  Fin del itinerario
                </span>
                Volver al paquete
              </span>
              <span className="grid h-11 w-11 place-items-center rounded-full border border-forest-800/20 transition group-hover:bg-forest-800 group-hover:text-sand-100">
                <IconArrowRight className="h-4 w-4" />
              </span>
            </Link>
          )}
        </div>
      </section>

      <WhatsAppCTA
        url={wa}
        title={`¿Quieres saber más del día ${d.day}?`}
        text="Escríbenos por WhatsApp y te contamos los detalles de esta jornada, sin compromiso."
        label="Hablar por WhatsApp"
      />
    </>
  );
}
