import Image from 'next/image';
import { CONTACT } from '@/data/portfolio';

export function CtaBanner() {
  return (
    <section className="section cta-final-section" id="contato">
      <div className="container">
        <div className="cta-banner reveal">
          <div className="cta-profile">
            <Image
              src="/images/kayk-avatar.jpg"
              alt="Kayk Lima Personal Trainer"
              width={84}
              height={84}
              className="cta-avatar"
            />
            <div>
              <span className="section-eyebrow">Time KL · Caruaru &amp; Online</span>
              <h2>PRONTO PARA COMEÇAR COM ESTRATÉGIA?</h2>
              <p>
                Agende sua avaliação física ou tire suas dúvidas diretamente comigo no WhatsApp.
              </p>
            </div>
          </div>

          <div className="cta-actions">
            <a
              href={CONTACT.whatsappUrl(
                'Olá, Kayk! Gostaria de agendar minha avaliação e começar a treinar no Time KL.'
              )}
              className="btn btn-primary btn-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar no WhatsApp
              <span>{CONTACT.phoneDisplay}</span>
            </a>
            <div className="social-links-row">
              <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram {CONTACT.instagramHandle}
              </a>
              <span aria-hidden="true">·</span>
              <a href={CONTACT.threadsUrl} target="_blank" rel="noopener noreferrer">
                Threads
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
