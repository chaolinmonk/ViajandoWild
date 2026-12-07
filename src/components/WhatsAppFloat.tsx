import { WhatsAppIcon } from "./Footer";

interface Props {
  url: string;
  label?: string;
}

/** Botón flotante de WhatsApp: visible pero discreto. */
export default function WhatsAppFloat({ url, label = "Consultar por WhatsApp" }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#25D366] py-3.5 pl-4 pr-4 text-forest-950 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.55)] transition-all duration-300 hover:pr-6 sm:bottom-7 sm:right-7"
    >
      <span className="grid h-7 w-7 place-items-center">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[220px] group-hover:opacity-100">
        {label}
      </span>
      <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-cream bg-white/90" />
    </a>
  );
}
