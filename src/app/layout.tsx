import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { getContent } from "@/lib/content";
import { waLink, WA_MESSAGES } from "@/lib/whatsapp";
import "./globals.css"; 

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const revalidate = 60;

const SITE_URL = "https://viajandowild.cl";

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getContent();
  const url = SITE_URL;

  return {
    metadataBase: new URL(url),
    title: {
      default: "ViajandoWild | Viajes privados y personalizados por África",
      template: "%s | ViajandoWild",
    },
    description:
      "Viajes privados por África con guía hispanohablante: safaris, naturaleza, cultura y experiencias personalizadas en Sudáfrica, organizadas de principio a fin.",
    keywords: [
      "viajes a Sudáfrica en español",
      "safari Sudáfrica",
      "safari privado África",
      "guía turístico español Sudáfrica",
      "viajes personalizados África",
      "Parque Kruger",
      "Ruta Panorama Sudáfrica",
      "tour Ciudad del Cabo",
    ],
    openGraph: {
      type: "website",
      locale: "es_ES",
      url,
      siteName: settings.brandName,
      title: "ViajandoWild | Viajes privados por África",
      description:
        "Descubre África a tu ritmo: viajes privados y personalizados con guía en español.",
      images: [{ url: "/images/hero/og-cover.jpg", width: 1200, height: 630, alt: "Safari al atardecer en África" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "ViajandoWild | Viajes privados por África",
      description: "Safaris y experiencias privadas por África con guía en español.",
      images: ["/images/hero/og-cover.jpg"],
    },
    robots: { index: true, follow: true },
    alternates: { canonical: url },
  };
}

export const viewport: Viewport = {
  themeColor: "#0e2417",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { settings } = await getContent();
  const wa = waLink(WA_MESSAGES.general, settings.whatsappNumber);

  // Obtener idioma de localStorage solo en el cliente (al recargar la página)
  const storedLang = typeof window !== "undefined" ? localStorage.getItem("viajandowild-lang") : "es";
  const currentLang = storedLang === "en" ? "en" : "es";

  return (
    <html lang={currentLang} className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest-800 focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          Saltar al contenido
        </a>
        <Header lang={currentLang} />
        <main id="contenido">
          {children}
        </main>
        <Footer settings={settings} />
        <WhatsAppFloat url={wa} />
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            name: settings.brandName,
            description: settings.description,
            url: SITE_URL,
            email: settings.email,
            telephone: settings.whatsappDisplay,
            areaServed: ["South Africa"],
            knowsLanguage: ["es", "en"],
            founder: { "@type": "Person", name: "Marcos Solis-Peralta", jobTitle: "Guía turístico" },
            offers: {
              "@type": "Offer",
              description: "Viajes privados y personalizados por África. Precio bajo consulta.",
              priceCurrency: "USD",
              price: "0",
            },
          }) }}
        />
      </body>
    </html>
  );
}