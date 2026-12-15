
import { WhatsAppIcon } from "./Footer";

interface Props {
  url: string;
  label?: string;
}

export default function WhatsAppFloat({
  url,
  label = "Consultar por WhatsApp"
}: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed bottom-5 right-5 z-40 grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-forest-950 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-110 sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon className="h-8 w-8" />

      <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-cream bg-white/90" />

      <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-forest-950 px-3 py-2 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {label}
      </span>
    </a>
  );
}
