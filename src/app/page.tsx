import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import PhotoMosaic from "@/components/PhotoMosaic";
import {
  IconArrowRight,
  IconCompass,
  IconCulture,
  IconMountain,
  IconPlane,
  IconPrivate,
  IconSafari,
} from "@/components/icons";
import { getContent, getMainPackage } from "@/lib/content";
import { waLink, WA_MESSAGES } from "@/lib/whatsapp";
import type { GalleryImage } from "@/types";

export const revalidate = 60;

const VALUE_CARDS = [
  {
    icon: "safari",
    title: "Safaris y vida salvaje",
    text: "Observación de animales en parques como Kruger, con tiempo para detenerse y disfrutar cada encuentro.",
  },
  {
    icon: "nature",
    title: "Naturaleza y paisajes",
    text: "Costas, bosques, montañas y rutas panorámicas: la geografía de África en primera persona.",
  },
  {
    icon: "culture",
    title: "Cultura e historia",
    text: "Ciudades con historia, barrios con identidad y lugares que explican el pasado del continente.",
  },
  {
    icon: "private",
    title: "Viajes privados y personalizados",
    text: "Vehículo privado, ritmo propio y un itinerario que se adapta a quienes viajan.",
  },
] as const;

const WHY_US = [
  { title: "Experiencia en destinos africanos", text: "Más de 30 años conociendo rutas, paisajes y realidades del sur de África." },
  { title: "Atención personalizada", text: "Cada viaje se diseña según los intereses, el ritmo y las fechas de cada grupo." },
  { title: "Acompañamiento de un guía", text: "Un guía presente durante todo el recorrido, no solamente en algunos tramos." },
  { title: "Transporte y alojamiento organizados", text: "Vuelos regionales, traslados privados y hoteles coordinados de principio a fin." },
  { title: "Experiencias culturales y naturales", text: "Ciudades históricas, reservas naturales, safaris y encuentros locales." },
  { title: "Comunicación en español y en inglés", text: "Toda la información, las explicaciones y la atención en tu idioma." },
];

function FeatureIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  switch (name) {
    case "safari":
      return <IconSafari className={className} />;
    case "nature":
      return <IconMountain className={className} />;
    case "culture":
      return <IconCulture className={className} />;
    case "private":
      return <IconPrivate className={className} />;
    case "plane":
      return <IconPlane className={className} />;
    default:
      return <IconCompass className={className} />;
  }
}

export default async function HomePage() {
  const [content, pkg] = await Promise.all([getContent(), getMainPackage()]);
  const { settings, guide, gallery } = content;
  const wa = waLink(WA_MESSAGES.general, settings.whatsappNumber);

  const featured: GalleryImage[] = gallery.slice(0, 6);

  return (
    <>
      {/* ---------------------------------------------------- HERO */}
      <section className="relative isolate flex min-h-[92vh] items-end overflow-hidden sm:min-h-[100vh]">
        <Image
          src="/images/hero/hero-savanna v2.jpg"
          alt="Elefantes en la sabana africana al atardecer"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-950/55 to-forest-950/40" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(10,26,17,0.85)_0%,rgba(10,26,17,0.35)_45%,transparent_75%)]" />

        <div className="container-page relative z-10 pb-20 pt-36 sm:pb-28 sm:pt-44">
          <Reveal>
            <p className="eyebrow text-olive-400">
              <span className="h-px w-10 bg-olive-400/70" />
              Viajes privados por África · guía en español
            </p>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="display-title mt-6 max-w-4xl text-[2.6rem] leading-[1.05] text-white sm:text-6xl lg:text-[4.6rem]">
              Descubre África.
              <span className="block italic text-sand-200">Vive una experiencia inolvidable.</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-sand-200/90 sm:text-lg">
              Viajes privados y personalizados por África, acompañados por un guía con experiencia y
              atención en español y en inglés.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href={pkg ? `/viajes/${pkg.slug}` : "/viajes"}
                className="btn-light group px-8 py-4 text-base"
              >
                Descubrir el viaje
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light px-8 py-4 text-base"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 pt-8 sm:grid-cols-4">
              {[
                { t: "12 días", d: "de recorrido" },
                { t: "6 destinos", d: "principales" },
                { t: "100% privado", d: "vehículo propio" },
                { t: "En español", d: "durante todo el viaje" },
              ].map((s) => (
                <div key={s.t}>
                  <dt className="font-display text-2xl text-white sm:text-3xl">{s.t}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.16em] text-sand-300/75">{s.d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="absolute bottom-6 right-6 hidden flex-col items-center gap-2 text-sand-300/70 lg:flex">
          <span className="text-[0.6rem] uppercase tracking-[0.3em]">scroll</span>
          <span className="h-14 w-px bg-gradient-to-b from-sand-300/70 to-transparent" />
        </div>
      </section>

      {/* ------------------------------------- 2. LA EXPERIENCIA */}
      <section className="section bg-cream">
        <div className="container-page">
          <SectionHeading
            eyebrow="La experiencia"
            title="África se vive, no solamente se visita."
            description="Descubre paisajes extraordinarios, ciudades llenas de historia, reservas naturales y encuentros inolvidables con la vida salvaje. Cada viaje está diseñado para disfrutar África de una manera cercana, personalizada y acompañada."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_CARDS.map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <article className="group h-full rounded-2xl border border-forest-800/10 bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-forest-700/30 hover:shadow-soft">
                  <span className="grid h-13 w-13 place-items-center rounded-full bg-sand-200 text-forest-700 transition-colors duration-500 group-hover:bg-forest-800 group-hover:text-sand-100">
                    <FeatureIcon name={c.icon} />
                  </span>
                  <h3 className="mt-6 font-display text-xl text-forest-900">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{c.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------- 3. VIAJE DESTACADO */}
      {pkg && (
        <section className="section relative overflow-hidden bg-sand-100">
          <div className="container-page">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-card sm:aspect-[5/4] lg:aspect-[4/5]">
                  <Image
                    src={pkg.heroImage}
                    alt={pkg.heroAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 -right-3 hidden rounded-2xl bg-forest-800 px-6 py-4 text-sand-100 shadow-soft sm:block lg:-right-8">
                  <p className="text-[0.62rem] uppercase tracking-[0.24em] text-olive-400">Salida</p>
                  <p className="mt-1 font-display text-lg">{pkg.startCity}</p>
                  <p className="mt-2 text-[0.62rem] uppercase tracking-[0.24em] text-olive-400">Regreso</p>
                  <p className="mt-1 font-display text-lg">{pkg.endCity}</p>
                </div>
              </Reveal>

              <div>
                <SectionHeading
                  eyebrow="Viaje destacado"
                  title={pkg.name}
                  description={pkg.subtitle}
                />

                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-forest-800/10 pt-7 sm:grid-cols-3">
                  {[
                    { t: "Duración", d: pkg.duration },
                    { t: "Tipo de viaje", d: pkg.travelType },
                    { t: "Transporte", d: pkg.transport },
                    { t: "Guía", d: `Acompañamiento en ${pkg.guideLanguage.toLowerCase()}` },
                    { t: "Inicio", d: pkg.startCity },
                    { t: "Final", d: pkg.endCity },
                  ].map((s) => (
                    <div key={s.t}>
                      <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-olive-600">
                        {s.t}
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium text-forest-900">{s.d}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-olive-600">
                    Recorrido
                  </p>
                  <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-forest-800">
                    {pkg.destinations.map((d, i) => (
                      <li key={d} className="flex items-center gap-2">
                        <span className="rounded-full bg-white px-3.5 py-1.5 text-[0.78rem] font-medium shadow-[0_10px_30px_-24px_rgba(14,36,23,0.9)]">
                          {d}
                        </span>
                        {i < pkg.destinations.length - 1 && (
                          <span className="text-olive-500" aria-hidden>
                            →
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-9 flex flex-wrap gap-3">
                  <Link href={`/viajes/${pkg.slug}/itinerario`} className="btn-primary group">
                    Explorar itinerario completo
                    <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link href={`/viajes/${pkg.slug}`} className="btn-outline">
                    Ver el paquete
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ----------------------------------- 4. POR QUÉ VIAJAR CON NOSOTROS */}
      <section className="section bg-forest-900">
        <div className="container-page">
          <SectionHeading
            eyebrow="Por qué viajar con nosotros"
            title="Un viaje organizado, acompañado y sin apuros."
            description="No vendemos solamente un itinerario: acompañamos cada etapa, desde la primera consulta hasta el último traslado."
            tone="light"
          />

          <div className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map((w, i) => (
              <Reveal key={w.title} delay={i * 60}>
                <div className="border-t border-white/15 pt-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm text-olive-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-xl text-white">{w.title}</h3>
                  </div>
                  <p className="mt-3 pl-8 text-sm leading-relaxed text-sand-200/80">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------- 5. FOTOGRAFÍAS DESTACADAS */}
      <section className="section bg-cream">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Galería"
              title="África, a travéz del lente"
              description="Safaris, paisajes, costas, ciudades y experiencias recogidas en el camino."
            />
            <Reveal className="shrink-0">
              <Link href="/galeria" className="btn-outline group">
                Ver todas las fotografías
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <PhotoMosaic images={featured} className="mt-12" />
        </div>
      </section>

      {/* --------------------------------------- 6. EL GUÍA */}
      {guide && (
        <section className="section relative overflow-hidden bg-sand-100">
          <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-card">
                <Image
                  src={guide.photos[0]?.src || guide.heroImage}
                  alt={guide.photos[0]?.alt || guide.heroAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Sobre el guía" title="Tu guía para descubrir África" />

              <Reveal delay={80}>
                <p className="mt-6 text-base leading-relaxed text-ink-soft sm:text-lg">
                  {guide.name} nació en Chile y emigró a Sudáfrica en 1981. Con más de 30 años de
                  experiencia como guía, ha recorrido buena parte del continente africano y conoce
                  personalmente las rutas, los paisajes y las personas que hacen de cada viaje algo
                  distinto.
                </p>
              </Reveal>

              <Reveal delay={140}>
                <ul className="mt-7 flex flex-wrap gap-2.5">
                  {guide.languages.map((l) => (
                    <li
                      key={l}
                      className="rounded-full border border-forest-800/20 bg-white px-4 py-2 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-forest-800"
                    >
                      {l}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={200}>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Link href="/sobre-el-guia" className="btn-primary group">
                    Conoce al guía
                    <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <a
                    href={waLink(WA_MESSAGES.guide, settings.whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    Escribirle por WhatsApp
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* --------------------------------------- 7. CTA FINAL */}
      <WhatsAppCTA url={wa} />
    </>
  );
}
