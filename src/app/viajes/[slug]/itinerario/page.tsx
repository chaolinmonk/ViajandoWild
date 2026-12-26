import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import RouteMap from "@/components/RouteMap";
import ItineraryTimeline from "@/components/ItineraryTimeline";
import { IconArrowRight, IconBed, IconCalendar, IconPin } from "@/components/icons";
import { getContent, getPackage } from "@/lib/content";
import { waLink, WA_MESSAGES } from "@/lib/whatsapp";
import JsonLd from "@/components/JsonLd";

export const revalidate = 60;

const SITE_URL = "https://viajandowild.cl";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackage(slug);
  if (!pkg) return { title: "Itinerario no encontrado" };
  return {
    title: `Itinerario día por día · ${pkg.name}`,
    description:
      `Itinerario completo de ${pkg.duration} por Sudáfrica: ${pkg.destinations.join(", ")}. ` +
      "Fechas, actividades, alojamientos y comidas de cada jornada.",
    alternates: { canonical: `/viajes/${pkg.slug}/itinerario` },
  };
}

export default async function ItinerarioPage({ params }: Props) {
  const { slug } = await params;
  const pkg = await getPackage(slug);
  if (!pkg || pkg.status !== "published") notFound();

  const { settings } = await getContent();
  const wa = waLink(WA_MESSAGES.itinerary(pkg.name), settings.whatsappNumber);

  const facts = [
    { icon: <IconCalendar className="h-4 w-4" />, label: "Duración", value: pkg.duration },
    { icon: <IconPin className="h-4 w-4" />, label: "Recorrido", value: `${pkg.startCity} → ${pkg.endCity}` },
    { icon: <IconBed className="h-4 w-4" />, label: "Alojamientos", value: `${pkg.hotels.length} hoteles y lodges` },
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
            { "@type": "ListItem", position: 4, name: "Itinerario", item: `${SITE_URL}/viajes/${pkg.slug}/itinerario` },
          ],
        }}
      />
      <PageHero
        image={pkg.heroImage}
        alt={pkg.heroAlt}
        eyebrow="Itinerario detallado"
        title={`${pkg.name}: ${pkg.duration} día a día`}
        description="Fechas, destinos, actividades, alojamientos y comidas de cada jornada del recorrido."
        height="md"
        priority
      >
        <Link href={`/viajes/${pkg.slug}`} className="btn-light">
          Ver el paquete
        </Link>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
          Consultar por WhatsApp
        </a>
      </PageHero>

      <section className="border-b border-forest-800/10 bg-cream">
        <div className="container-page flex flex-wrap gap-x-10 gap-y-5 py-7">
          {facts.map((f) => (
            <p key={f.label} className="flex items-center gap-3 text-sm">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-sand-200 text-forest-700">
                {f.icon}
              </span>
              <span>
                <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-olive-600">
                  {f.label}
                </span>
                <span className="font-medium text-forest-900">{f.value}</span>
              </span>
            </p>
          ))}
        </div>
      </section>

      {/* Mapa del recorrido */}
      <section className="section bg-sand-100">
        <div className="container-page">
          <SectionHeading
            eyebrow="Mapa del recorrido"
            title="Las paradas del viaje"
            description="Ubicaciones geográficas reales de cada destino del itinerario, en el orden en que se visitan."
            align="center"
          />
          <Reveal className="mt-10">
            <RouteMap stops={pkg.route} />
          </Reveal>
        </div>
      </section>

      {/* Día por día */}
      <section className="section bg-cream">
        <div className="container-page">
          <SectionHeading
            eyebrow="Jornada a jornada"
            title="Los 12 días del viaje"
            description="Selecciona un día para conocer la experiencia completa, su galería y la información de alojamiento y comidas."
          />

          <div className="mt-12">
            <ItineraryTimeline days={pkg.days} packageSlug={pkg.slug} />
          </div>

          <Reveal className="mt-4 flex flex-wrap gap-3">
            <Link href={`/viajes/${pkg.slug}`} className="btn-outline group">
              Volver al paquete
              <IconArrowRight className="h-4 w-4 -rotate-180 transition-transform group-hover:-translate-x-1" />
            </Link>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Tengo preguntas sobre el itinerario
            </a>
          </Reveal>
        </div>
      </section>

      {/* Alojamientos del recorrido */}
      <section className="section bg-sand-100">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dónde se duerme"
            title="Alojamientos indicados en el itinerario"
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pkg.hotels.map((h, i) => (
              <Reveal key={h.id} delay={i * 50}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-forest-800/10 bg-white p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest-800 text-sand-100">
                    <IconBed className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-olive-600">
                      {h.city}
                    </p>
                    <p className="mt-1 font-display text-lg leading-snug text-forest-900">{h.name}</p>
                    {h.pending && (
                      <p className="mt-2 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-earth-600">
                        · por confirmar
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppCTA
        url={wa}
        title="¿Tienes dudas sobre algún día del viaje?"
        text="Escríbenos y te contamos los detalles de cada jornada, con calma y en español."
        label="Consultar por WhatsApp"
      />
    </>
  );
}
