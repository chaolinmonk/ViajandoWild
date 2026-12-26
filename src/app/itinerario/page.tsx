import { permanentRedirect } from "next/navigation";
import { getMainPackage } from "@/lib/content";

export const revalidate = 60;

/** El itinerario sin prefijo redirige (308 permanente) al paquete publicado principal. */
export default async function ItinerarioRoot() {
  const pkg = await getMainPackage();
  permanentRedirect(pkg ? `/viajes/${pkg.slug}/itinerario` : "/viajes");
}
