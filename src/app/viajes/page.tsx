import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { IconArrowRight, IconCalendar, IconPin, IconUsers } from "@/components/icons";
import { getContent, getPackages } from "@/lib/content";
import { waLink, WA_MESSAGES } from "@/lib/whatsapp";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Viajes privados por África",
  description:
    "Paquetes de viaje privados y personalizados por África: safaris, naturaleza, cultura y ciudades del sur de África con guía en español.",
  alternates: { canonical: "/viajes" },
};

export default async function ViajesPage() {
  const [content, packages] = await Promise.all([getContent(), getPackages()]);
  const { settings } = content;
  const wa = waLink(WA_MESSAGES.general, settings.whatsappNumber);

  return (
    <>
      <PageHero
        image="/images/hero/viajes-hero.jpg"
        alt="Paisaje del sur de África visto desde una ruta panorámica"
        eyebrow="Nuestros viajes"
        title="Viajes diseñados para vivir África sin apuro"
        description="Itinerarios privados, grupos reducidos y acompañamiento en español, de principio a fin."
        height="md"
        priority
      >
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-light">
          Solicitar cotización personalizada
        </a>
      </PageHero>

      <section className="section bg-cream">
        <div className="container-page">
          {packages.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-forest-800/20 bg-sand-100 p-14 text-center">
              <p className="font-display text-2xl text-forest-900">
                Estamos preparando nuevos viajes
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm text-ink-soft">
                Escríbenos por WhatsApp y te contamos las opciones disponibles para tus fechas.
              </p>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary mt-7">
                Consultar por WhatsApp
              </a>
            </div>
          ) : (
            <div className="space-y-8">
              {packages.map((pkg, i) => (
                <Reveal key={pkg.slug} delay={i * 70}>
                  <article className="group grid overflow-hidden rounded-3xl border border-forest-800/10 bg-white shadow-[0_30px_70px_-55px_rgba(14,36,23,0.9)] transition-shadow duration-500 hover:shadow-soft lg:grid-cols-12">
                    <div className="relative aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[24rem]">
                      <Image
                        src={pkg.heroImage}
                        alt={pkg.heroAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-forest-800">
                        {pkg.eyebrow}
                      </span>
                    </div>

                    <div className="p-7 sm:p-9 lg:col-span-7">
                      <h2 className="display-title text-3xl text-forest-900">{pkg.name}</h2>
                      <p className="mt-4 text-base leading-relaxed text-ink-soft">{pkg.subtitle}</p>

                      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-forest-800">
                        <li className="flex items-center gap-2">
                          <IconCalendar className="h-4 w-4 text-olive-600" />
                          {pkg.duration}
                        </li>
                        <li className="flex items-center gap-2">
                          <IconPin className="h-4 w-4 text-olive-600" />
                          {pkg.startCity} → {pkg.endCity}
                        </li>
                        <li className="flex items-center gap-2">
                          <IconUsers className="h-4 w-4 text-olive-600" />
                          {pkg.travelType}
                        </li>
                      </ul>

                      <ol className="mt-6 flex flex-wrap gap-2">
                        {pkg.destinations.map((d) => (
                          <li
                            key={d}
                            className="rounded-full bg-sand-200 px-3.5 py-1.5 text-[0.75rem] font-medium text-earth-700"
                          >
                            {d}
                          </li>
                        ))}
                      </ol>

                      <div className="mt-8 flex flex-wrap gap-3">
                        <Link href={`/viajes/${pkg.slug}`} className="btn-primary group">
                          Ver el paquete
                          <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link href={`/viajes/${pkg.slug}/itinerario`} className="btn-outline">
                          Itinerario día por día
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <WhatsAppCTA url={wa} />
    </>
  );
}
