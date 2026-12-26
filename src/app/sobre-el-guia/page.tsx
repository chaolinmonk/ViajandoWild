import Image from "next/image";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { IconArrowRight, IconCheck, IconGlobe, IconUsers } from "@/components/icons";
import { getContent } from "@/lib/content";
import { waLink, WA_MESSAGES } from "@/lib/whatsapp";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Sobre el guía",
  description:
    "Conoce a Marcos Solis-Peralta, guía turístico con más de 30 años de experiencia recorriendo Sudáfrica y el sur de África, en español.",
  alternates: { canonical: "/sobre-el-guia" },
  openGraph: {
    title: "Sobre el guía | ViajandoWild",
    description: "Más de 30 años acompañando viajeros por África, en español.",
    images: [{ url: "/images/hero/og-cover.jpg", width: 680, height: 480, alt: "Safari al atardecer en África" }],
  },
};

export default async function SobreGuiaPage() {
  const { settings, guide } = await getContent();
  const wa = waLink(WA_MESSAGES.guide, settings.whatsappNumber);

  const cv = guide.cvUrl;

  return (
    <>
      <PageHero
        image={guide.heroImage}
        alt={guide.heroAlt}
        eyebrow="Sobre el guía"
        title={guide.name}
        description={guide.role}
        height="md"
        priority
      >
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-light">
          Hablar con Marcos
        </a>
        <a href={cv} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">
          Ver CV (PDF)
        </a>
      </PageHero>

      {/* Presentación */}
      <section className="section bg-cream">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Quién te acompaña" title={guide.lead} />

            <div className="prose-balance mt-6 text-base leading-relaxed text-ink-soft sm:text-lg">
              {guide.story.map((p, i) => (
                <Reveal key={i} delay={i * 50}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="mt-9 rounded-2xl border border-forest-800/10 bg-sand-100 p-6">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.18em] text-olive-600">
                  Estilo de viaje
                </p>
                <p className="mt-3 text-sm leading-relaxed text-forest-900">{guide.style}</p>
                <p className="mt-5 font-display text-xl italic text-forest-800">
                  «{guide.motto}»
                </p>
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-5">
            {/* Cifras */}
            <Reveal>
              <div className="grid grid-cols-2 gap-4">
                {guide.experience.map((e) => (
                  <div
                    key={e.label}
                    className="rounded-2xl border border-forest-800/10 bg-white p-5 text-center"
                  >
                    <p className="font-display text-3xl text-forest-900">{e.value}</p>
                    <p className="mt-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-olive-600">
                      {e.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Idiomas */}
            <Reveal delay={70}>
              <div className="mt-5 rounded-2xl border border-forest-800/10 bg-white p-6">
                <p className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-olive-600">
                  <IconGlobe className="h-4 w-4" />
                  Idiomas
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {guide.languages.map((l) => (
                    <li
                      key={l}
                      className="rounded-full bg-sand-200 px-4 py-2 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-forest-800"
                    >
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Actividades */}
            <Reveal delay={120}>
              <div className="mt-5 rounded-2xl border border-forest-800/10 bg-white p-6">
                <p className="flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-olive-600">
                  <IconUsers className="h-4 w-4" />
                  Qué puede organizar para ti
                </p>
                <ul className="mt-4 space-y-3">
                  {guide.activities.map((a) => (
                    <li key={a} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                      <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-olive-600" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Fotografías del guía */}
      <section className="section bg-sand-100">
        <div className="container-page">
          <SectionHeading
            eyebrow="Imágenes"
            title="Marcos en imágenes"
            description="Fotografías de sus actividades al aire libre, sus salidas y su faceta como bailarín y corredor."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {guide.photos.map((p, i) => (
              <Reveal key={p.src} delay={i * 70}>
                <figure className="group overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-48px_rgba(14,36,23,0.8)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand-300">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  {p.caption && (
                    <figcaption className="p-5 text-sm font-medium text-forest-900">
                      {p.caption}
                    </figcaption>
                  )}
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-cream">
        <div className="container-page">
          <Reveal className="flex flex-col items-start gap-6 rounded-3xl border border-forest-800/10 bg-white p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="display-title text-2xl text-forest-900 sm:text-3xl">
                ¿Quieres viajar con Marcos?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                Cuéntanos qué tipo de experiencia buscas y os propondremos un itinerario a medida,
                con calma y en español.
              </p>
              <a
                href={cv}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest-800 underline-offset-4 hover:underline"
              >
                Descargar CV completo (PDF)
                <IconArrowRight className="h-4 w-4" />
              </a>
            </div>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              Escribir por WhatsApp
            </a>
          </Reveal>
        </div>
      </section>

      <WhatsAppCTA
        url={wa}
        title="Hablemos de tu viaje"
        text="Pregúntale directamente a Marcos todo lo que necesites saber antes de reservar."
        label="Hablar con el guía"
      />
    </>
  );
}
