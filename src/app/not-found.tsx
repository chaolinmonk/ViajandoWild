import Link from "next/link";
import { getContent } from "@/lib/content";
import { waLink, WA_MESSAGES } from "@/lib/whatsapp";

export const metadata = {
  title: "Página no encontrada",
  robots: { index: false },
  // Sin canonical: una URL 404 no debe declarar canónica (evita consolidar rutas inválidas).
  alternates: { canonical: null },
};

export default async function NotFound() {
  let wa = waLink(WA_MESSAGES.general);
  try {
    const { settings } = await getContent();
    wa = waLink(WA_MESSAGES.general, settings.whatsappNumber);
  } catch {
    // sin contenido disponible: se usa el número por defecto
  }

  return (
    <section className="flex min-h-[70vh] items-center bg-cream">
      <div className="container-page py-24 text-center">
        <p className="eyebrow justify-center text-olive-600">
          <span className="h-px w-8 bg-olive-600/60" />
          Error 404
        </p>
        <h1 className="display-title mx-auto mt-5 max-w-2xl text-4xl text-forest-900 sm:text-5xl">
          Esta página se ha perdido en la sabana
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
          La dirección que buscas no existe o ha cambiado. Puedes volver al inicio o explorar
          nuestros viajes.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Volver al inicio
          </Link>
          <Link href="/viajes" className="btn-outline">
            Ver los viajes
          </Link>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
