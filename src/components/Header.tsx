"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/viajes", label: "Viajes" },
  { href: "/itinerario", label: "Itinerario" },
  { href: "/sobre-el-guia", label: "Sobre el guía" },
  { href: "/galeria", label: "Galería" },
  { href: "/contacto", label: "Contacto" },
];

interface Props {
  lang: "es" | "en";
}

export default function Header({ lang }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Textos según idioma
  const navLabels = lang === "en" ? [
    { href: "/", label: "Home" },
    { href: "/viajes", label: "Trips" },
    { href: "/itinerario", label: "Itinerary" },
    { href: "/sobre-el-guia", label: "About the guide" },
    { href: "/galeria", label: "Gallery" },
    { href: "/contacto", label: "Contact" },
  ] : NAV;

  // Las páginas con portada oscura inician con el header transparente
  const overlayPaths = ["/", "/viajes", "/sobre-el-guia"];
  const isOverlay =
    overlayPaths.includes(pathname) ||
    (pathname.startsWith("/itinerario/dia-") ?? false) ||
    pathname === "/galeria";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open || !isOverlay;

  const handleLangChange = (newLang: "es" | "en") => {
    try {
      localStorage.setItem("viajandowild-lang", newLang);
      // Forzar actualización del atributo lang
      const html = document.documentElement;
      html.lang = newLang;
      // Recargar la página para aplicar todos los cambios
      window.location.reload();
    } catch (e) {
      console.error("Error changing language:", e);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-cream/95 backdrop-blur-md shadow-[0_1px_0_rgba(20,48,31,0.10)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-page flex h-18 items-center justify-between gap-6 py-3 sm:h-20">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="ViajandoWild - Inicio"
        >
          <span
            className={`grid h-10 w-10 place-items-center rounded-full border text-[0.7rem] font-bold tracking-widest transition-colors ${
              solid
                ? "border-forest-800/25 bg-forest-800 text-sand-100"
                : "border-white/50 bg-white/10 text-white backdrop-blur-sm"
            }`}
            aria-hidden
          >
            PP
          </span>
          <span className="leading-tight">
            <span
              className={`block font-display text-lg font-semibold tracking-tight sm:text-xl ${
                solid ? "text-forest-900" : "text-white"
              }`}
            >
              ViajandoWild
            </span>
            <span
              className={`block text-[0.62rem] font-medium uppercase tracking-[0.3em] ${
                solid ? "text-olive-600" : "text-white/75"
              }`}
            >
              sin apuro · África
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {navLabels.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[0.83rem] font-medium tracking-wide transition-colors ${
                  solid
                    ? active
                      ? "text-forest-800"
                      : "text-ink-soft hover:text-forest-800"
                    : active
                      ? "text-white"
                      : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-current transition-all duration-300 ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/27828287674"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden rounded-full px-5 py-2.5 text-[0.8rem] font-semibold transition-all duration-300 sm:inline-flex ${
              solid
                ? "bg-forest-800 text-sand-100 hover:bg-forest-700"
                : "bg-white/95 text-forest-900 hover:bg-white"
            }`}
          >
            Consultar por WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors lg:hidden ${
              solid
                ? "border-forest-800/20 text-forest-900"
                : "border-white/40 text-white"
            }`}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-full bg-current transition-all duration-300 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[6px] h-0.5 w-full bg-current transition-all duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-[12px] h-0.5 w-full bg-current transition-all duration-300 ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>

          {/* Botón de cambio de idioma - solo en mobile y desktop */}
          <button
            type="button"
            onClick={() => handleLangChange(lang === "es" ? "en" : "es")}
            aria-label={lang === "es" ? "Cambiar a inglés" : "Cambiar a español"}
            className={`rounded-full px-3 py-2 text-[0.7rem] font-medium transition-colors lg:ml-4 ${
              solid
                ? "border-forest-800/20 text-forest-900"
                : "border-white/40 text-white"
            }`}
          >
            {lang === "es" ? "EN" : "ES"}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        className={`overflow-hidden border-t border-forest-800/10 bg-cream transition-[max-height,opacity] lg:hidden ${
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ transitionDuration: "400ms" }}
      >
        <nav className="container-page flex flex-col gap-1 py-5" aria-label="Principal móvil">
          {navLabels.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                  active ? "bg-forest-800 text-sand-100" : "text-ink hover:bg-sand-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href="https://wa.me/27828287674"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-xl bg-forest-800 px-4 py-3.5 text-center text-base font-semibold text-sand-100"
          >
            Consultar por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );

  // Función de cambio de idioma - debe estar fuera del componente por cómo JSX funciona
  // pero la puse aquí para mantenerlo simple. Actually, this won't work as written.
  // The handleLangChange function is defined inside the component but used in the button onClick.
  // This should work because it's defined before the return.
}