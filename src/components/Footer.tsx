import Link from "next/link";
import type { SiteSettings } from "@/types";
import { waLink, WA_MESSAGES } from "@/lib/whatsapp";

const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/viajes", label: "Viajes" },
  { href: "/itinerario", label: "Itinerario" },
  { href: "/sobre-el-guia", label: "Sobre el guía" },
  { href: "/galeria", label: "Galería" },
  { href: "/contacto", label: "Contacto" },
];

export default function Footer({ settings }: { settings: SiteSettings }) {
  const wa = waLink(WA_MESSAGES.general, settings.whatsappNumber);

  return (
    <footer className="bg-forest-950 text-sand-200">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <p className="font-display text-2xl font-semibold text-white">{settings.brandName}</p>
          <p className="mt-2 text-[0.7rem] font-medium uppercase tracking-[0.3em] text-olive-400">
            {settings.brandShort} · sin apuro
          </p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand-300/80">
            Viajes privados y personalizados por África, acompañados por un guía con experiencia y
            atención en español.
          </p>
          {settings.socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-3">
              {settings.socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-sand-200 transition hover:border-white/40 hover:text-white"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav className="md:col-span-3" aria-label="Pie de página">
          <p className="eyebrow text-olive-400">Navegación</p>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="text-sand-300/85 transition-colors hover:text-white"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="eyebrow text-olive-400">Contacto</p>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white transition-colors hover:text-olive-400"
              >
                WhatsApp {settings.whatsappDisplay}
              </a>
              <span className="block text-xs text-sand-300/60">Consultas y cotizaciones</span>
            </li>
            <li>
              <a
                href={`mailto:${settings.email}`}
                className="text-sand-300/85 transition-colors hover:text-white"
              >
                {settings.email}
              </a>
            </li>
            <li>
              <a
                href={settings.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sand-300/85 transition-colors hover:text-white"
              >
                {settings.website.replace("https://", "")}
              </a>
            </li>
          </ul>

          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-forest-950 transition hover:brightness-95"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Hablar por WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-sand-300/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{settings.copyright}</p>
          <p>
            Guía turístico en español · Sudáfrica y el sur de África ·{" "}
            <Link href="/contacto" className="underline-offset-2 hover:text-white hover:underline">
              Contacto
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.21-8.24 8.21Z" />
    </svg>
  );
}
