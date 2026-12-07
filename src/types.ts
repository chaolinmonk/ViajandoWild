/* Tipos del contenido editable (data/content.json) */

export interface SiteSettings {
  brandName: string;
  brandShort: string;
  tagline: string;
  description: string;
  whatsappNumber: string; // solo digitos: 56934003592
  whatsappDisplay: string;
  email: string;
  website: string;
  oldSiteUrl: string;
  copyright: string;
  /** Redes sociales reales y verificables. Vacío = no se muestran. */
  socials: { name: string; url: string }[];
  /** Estado del precio: oculto hasta confirmación del administrador */
  priceStatus: "on_request" | "published";
  priceNote: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  place: string;
  country: string;
  date: string; // ISO o ""
  category: string;
  tags: string[];
  description?: string;
}

export interface DayImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface TripDay {
  id: string; // dia-1 ... dia-12
  day: number;
  date: string; // 2027-04-10
  dateLabel: string; // 10 de abril de 2027
  destination: string;
  title: string;
  summary: string;
  description: string[];
  activities: string[];
  lodging?: string;
  /** true cuando el dato proviene de fuentes que difieren y requiere confirmación */
  lodgingPending?: boolean;
  meals: string[];
  transport: string;
  notes?: string[];
  heroImage: string;
  heroAlt: string;
  gallery: DayImage[];
}

export interface Hotel {
  id: string;
  name: string;
  city: string;
  description: string;
  services: string[];
  image: string;
  imageAlt: string;
  pending?: boolean;
  pendingNote?: string;
}

export interface RouteStop {
  name: string;
  description?: string;
  lat: number;
  lng: number;
}

export interface TripPackage {
  slug: string;
  name: string;
  eyebrow: string;
  subtitle: string;
  status: "published" | "draft";
  duration: string;
  startDate: string;
  endDate: string;
  startCity: string;
  endCity: string;
  travelType: string;
  transport: string;
  guideLanguage: string;
  heroImage: string;
  heroAlt: string;
  intro: string[];
  destinations: string[];
  route: RouteStop[];
  highlights: { title: string; text: string; icon: string }[];
  days: TripDay[];
  includes: string[];
  excludes: string[];
  hotels: Hotel[];
  gallery: string[]; // ids de images de la galeria
}

export interface GuideProfile {
  name: string;
  role: string;
  heroImage: string;
  heroAlt: string;
  photos: { src: string; alt: string; caption?: string }[];
  lead: string;
  story: string[];
  languages: string[];
  style: string;
  motto: string;
  experience: { label: string; value: string }[];
  activities: string[];
  cvUrl: string;
}

export interface Content {
  settings: SiteSettings;
  guide: GuideProfile;
  packages: TripPackage[];
  gallery: GalleryImage[];
  galleryCategories: string[];
}
