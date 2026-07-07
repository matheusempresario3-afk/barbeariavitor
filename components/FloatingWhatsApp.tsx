import { MessageCircle } from "lucide-react";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export function FloatingWhatsApp() {
  return (
    <WhatsAppLink
      ariaLabel="Agendar horário pelo WhatsApp"
      className="floating-whatsapp"
    >
      <MessageCircle aria-hidden="true" size={24} />
      <span className="sr-only">Agendar horário pelo WhatsApp</span>
    </WhatsAppLink>
  );
}
