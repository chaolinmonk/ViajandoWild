import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryExplorer from "@/components/GalleryExplorer";
import WhatsAppCTA from "@/components/WhatsAppCTA";
import { getContent } from "@/lib/content";
import { waLink, WA_MESSAGES } from "@/lib/whatsapp";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Galería de fotografías",
  description:
    "Galería de fotografías de Sudáfrica y el sur de África: vida salvaje, paisajes, costas, ciudades, cultura y gastronomía, con buscador y filtros.",
  alternates: { canonical: "/galeria" },
  openGraph: {
    title: "Galería de fotografías | ViajandoWild",
    description: "Safaris, paisajes, costas y ciudades del sur de África, fotograma a fotograma.",
    images: [{ url: "/images/hero/og-cover.jpg", width: 680, height: 480, alt: "Safari al atardecer en África" }],
  },
};

export default async function GaleriaPage() {
  const { settings, gallery, galleryCategories } = await getContent();
  const wa = waLink(WA_MESSAGES.gallery, settings.whatsappNumber);

  return (
    <>
      <PageHero
        image="/images/gallery/sud-africa-hero.jpg"
        alt="Elefantes en un punto de agua del Parque Kruger"
        eyebrow="Galería"
        title="África, fotograma a fotograma"
        description="Vida salvaje, paisajes, costas, ciudades, cultura y gastronomía recogidos en el camino. Usa el buscador y los filtros para explorar."
        height="md"
        priority
      />

      <section className="section bg-cream">
        <div className="container-page">
          <GalleryExplorer images={gallery} categories={galleryCategories} />
        </div>
      </section>

      <WhatsAppCTA
        url={wa}
        title="¿Te ha llamado la atención alguna foto?"
        text="Escríbenos y te contamos en qué parte del viaje podrías vivir esa experiencia."
        label="Consultar por WhatsApp"
      />
    </>
  );
}
