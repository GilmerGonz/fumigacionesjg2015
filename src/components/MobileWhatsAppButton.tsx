import { WHATSAPP_URL } from '../data/siteData';

export function MobileWhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Solicitar presupuesto por WhatsApp"
      className="md:hidden fixed bottom-lg right-lg z-50 inline-flex items-center gap-xs h-12 px-md rounded-full bg-primary text-on-primary shadow-md hover:bg-turquesa-hover transition-colors duration-state-change"
    >
      <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
        chat
      </span>
      <span className="font-label text-label-lg">WhatsApp</span>
    </a>
  );
}
