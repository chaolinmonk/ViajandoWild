import { redirect } from "next/navigation";
import { getMainPackage } from "@/lib/content";

export const revalidate = 60;

/** El itinerario sin prefijo redirige al paquete publicado principal. */
export default async function ItinerarioRoot() {
  const pkg = await getMainPackage();
  redirect(pkg ? `/viajes/${pkg.slug}/itinerario` : "/viajes");
}
