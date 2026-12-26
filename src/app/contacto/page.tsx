import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import JsonLd from "@/components/JsonLd";
import { IconMail, IconPhone, IconPin, IconCalendar, IconCompass } from "@/components/icons";
import { WhatsAppIcon } from "@/components/Footer";
import { getContent } from "@/lib/content";
import { waLink, WA_MESSAGES } from "@/lib/whatsapp";

export const revalidate = 60;

const SITE_URL = "https://viajandowild.cl";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta con ViajandoWild: WhatsApp, correo electrónico y consulta de cotización para viajes privados por África con guía en español.",
  alternates: { canonical: "/contacto" },
  openGraph: {
    title: "Contacto | ViajandoWild",
    description: "Cuéntanos tu viaje soñado por África y preparamos una cotización personalizada.",
    images: [{ url: "/images/hero/og-cover.jpg", width: 680, height: 480, alt: "Safari al atardecer en África" }],
  },
};

const PASOS = [
  {
    icon: "chat",
    title: "Escríbenos por WhatsApp",
    text: "Cuéntanos qué destinos te interesan, tus fechas aproximadas y cuántos viajan.",
  },
  {
    icon: "compass",
    title: "Diseñamos tu itinerario",
    text: "Proponemos un recorrido a medida: duración, alojamientos, actividades y ritmo del viaje.",
  },
  {
    icon: "calendar",
    title: "Confirmas y viajas",
    text: "Ajustamos los detalles contigo y te acompañamos durante toda la experiencia, en español.",
  },
];

export default async function ContactoPage() {
  const { settings } = await getContent();
  const wa = waLink(WA_MESSAGES.quote, settings.whatsappNumber);

  const contactItems = [
    {
      icon: <WhatsAppIcon className="h-5 w-5" />,
      label: "WhatsApp",
      value: settings.whatsappDisplay,
      href: wa,
      note: "Respuesta rápida · consultas y cotizaciones",
      external: true,
    },
    {
      icon: <IconMail className="h-5 w-5" />,
      label: "Correo electrónico",
      value: settings.email,
      href: `mailto:${settings.email}`,
      note: "Para documentos o consultas detalladas",
      external: false,
    },
    {
      icon: <IconPin className="h-5 w-5" />,
      label: "Base de operaciones",
      value: "Sudáfrica",
      href: null,
      note: "Viajes por Sudáfrica y el sur de África",
      external: false,
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contacto | ViajandoWild",
          url: `${SITE_URL}/contacto`,
          inLanguage: "es",
          about: {
            "@type": "TravelAgency",
            name: settings.brandName,
            url: SITE_URL,
            telephone: settings.whatsappDisplay,
            email: settings.email,
          },
        }}
      />
      <PageHero
        image="/images/gallery/atecer-cabo.jpg"
        alt="Atardecer sobre la costa de Sudáfrica"
        eyebrow="Contacto"
        title="Cuéntanos tu viaje soñado"
        description="Sin compromiso: escríbenos por WhatsApp y conversamos sobre fechas, destinos y el tipo de experiencia que buscas."
        height="md"
        priority
      >
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-light">
          Escribir por WhatsApp
        </a>
      </PageHero>

      {/* Datos de contacto */}
      <section className="section bg-cream">
        <div className="container-page">
          <SectionHeading
            eyebrow="Hablemos"
            title="Estamos al otro lado"
            description="Elige el canal que te resulte más cómodo. Toda la comunicación puede hacerse en español."
          />

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {contactItems.map((c, i) => (
              <Reveal key={c.label} delay={i * 70}>
                <div className="flex h-full flex-col rounded-2xl border border-forest-800/10 bg-white p-7 transition hover:-translate-y-1 hover:shadow-soft">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-sand-200 text-forest-700">
                    {c.icon}
                  </span>
                  <p className="mt-5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-olive-600">
                    {c.label}
                  </p>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.external ? "_blank" : undefined}
                      rel={c.external ? "noopener noreferrer" : undefined}
                      className="mt-2 font-display text-xl text-forest-900 underline-offset-4 transition hover:underline"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="mt-2 font-display text-xl text-forest-900">{c.value}</p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.note}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* CTA principal */}
          <Reveal delay={140}>
            <div className="mt-8 overflow-hidden rounded-3xl bg-forest-900">
              <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <h2 className="display-title text-2xl text-white sm:text-3xl">
                    Solicita tu cotización personalizada
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-sand-200/85 sm:text-base">
                    {settings.priceNote}
                  </p>
                </div>
                <div className="lg:col-span-4 lg:text-right">
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn inline-flex gap-3 bg-[#25D366] px-7 py-4 text-base font-semibold text-forest-950 transition hover:brightness-95"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Cotizar por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="section bg-sand-100">
        <div className="container-page">
          <SectionHeading
            eyebrow="Cómo funciona"
            title="Tres pasos sencillos"
            align="center"
          />

          <ol className="mt-11 grid gap-6 lg:grid-cols-3">
            {PASOS.map((p, i) => (
              <Reveal key={p.title} delay={i * 80} as="li">
                <div className="h-full rounded-2xl border border-forest-800/10 bg-white p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-forest-800 font-display text-lg text-sand-100">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-display text-xl text-forest-900">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Preguntas rápidas */}
      <section className="section bg-cream">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Antes de escribir"
              title="Información útil"
              description="Estos son los puntos que solemos consultar para preparar una primera propuesta."
            />
          </div>

          <div className="lg:col-span-7">
            <ul className="space-y-4">
              {[
                {
                  icon: <IconCalendar className="h-5 w-5" />,
                  t: "Fechas aproximadas",
                  d: "Aunque no tengas fechas fijas, un mes aproximado nos ayuda a proponerte opciones reales.",
                },
                {
                  icon: <IconCompass className="h-5 w-5" />,
                  t: "Destinos de interés",
                  d: "Safaris, ciudades, costa, montaña o una combinación: dinos qué te ilusiona.",
                },
                {
                  icon: <IconPin className="h-5 w-5" />,
                  t: "Número de viajeros",
                  d: "El viaje es privado, así que el grupo define el vehículo y los alojamientos.",
                },
              ].map((q, i) => (
                <Reveal key={q.t} delay={i * 60} as="li">
                  <div className="flex gap-4 rounded-2xl border border-forest-800/10 bg-white p-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand-200 text-forest-700">
                      {q.icon}
                    </span>
                    <div>
                      <p className="font-display text-lg text-forest-900">{q.t}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{q.d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={180}>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-7 w-full sm:w-auto"
              >
                Empezar una conversación
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
