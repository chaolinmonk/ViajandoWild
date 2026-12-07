/** Enlaces de WhatsApp con mensajes predefinidos por sección (URL-encoded). */

export const WA_NUMBER = "56934003592";

export function waLink(message: string, number: string = WA_NUMBER): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  general: "Hola, quisiera recibir información sobre los viajes privados por África.",
  package: (name: string, duration: string) =>
    `Hola, me interesa el paquete ${name} de ${duration}. ¿Podrían enviarme más información?`,
  itinerary: (name: string) =>
    `Hola, quisiera ver el itinerario completo del viaje ${name}. ¿Podrían enviármelo?`,
  day: (day: number, destination: string) =>
    `Hola, quisiera conocer más detalles sobre la experiencia del día ${day} (${destination}) del viaje por Sudáfrica.`,
  guide: "Hola, quisiera hablar con Marcos sobre un viaje privado por África.",
  gallery: "Hola, vi la galería de fotografías y me interesa organizar un viaje por África.",
  quote: "Hola, quisiera solicitar una cotización personalizada para un viaje privado por África.",
  custom: (text: string) => text,
};
