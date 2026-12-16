import { CONTACT } from '@/data/portfolio';
import { WhatsAppIcon } from './Icons';

export function WhatsAppFab() {
  return (
    <a
      href={CONTACT.whatsappUrl('Olá, Kayk! Quero agendar minha avaliação.')}
      className="whatsapp-fab"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com Kayk Lima no WhatsApp"
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
