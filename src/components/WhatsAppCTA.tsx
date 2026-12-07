import { WhatsAppIcon } from "./Footer";
import Reveal from "./Reveal";

interface Props {
  url: string;
  title?: string;
  text?: string;
  label?: string;
}

/** Franja de conversión reutilizable. */
export default function WhatsAppCTA({
  url,
  title = "¿Te gustaría descubrir África?",
  text = "Cuéntanos qué tipo de experiencia estás buscando y conversemos sobre tu próximo viaje.",
  label = "Hablar por WhatsApp",
}: Props) {
  return (
    <section className="relative overflow-hidden bg-forest-900">
      <div className="absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle_at_20%_20%,#9aa878_0,transparent_45%),radial-gradient(circle_at_80%_70%,#8a6a4b_0,transparent_45%)]" />
      <div className="container-page relative py-16 sm:py-20">
        <Reveal className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="display-title text-3xl text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base leading-relaxed text-sand-200/85 sm:text-lg">{text}</p>
          </div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn inline-flex shrink-0 gap-3 bg-[#25D366] px-8 py-4 text-base font-semibold text-forest-950 transition hover:brightness-95 hover:shadow-soft"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {label}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
