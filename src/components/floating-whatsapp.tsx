import { whatsappLink, defaultWhatsappMessage } from "@/config/site";
import { WhatsappIcon } from "@/components/icons";

/** Botão flutuante. Só aparece quando o número oficial estiver configurado. */
export function FloatingWhatsapp() {
  const href = whatsappLink(defaultWhatsappMessage);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Recitrack no WhatsApp (abre em nova aba)"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#25d366] text-[#062b14] shadow-[0_10px_40px_-8px_rgb(37_211_102/0.6)] transition-transform hover:scale-105"
    >
      <WhatsappIcon className="size-7" />
    </a>
  );
}
