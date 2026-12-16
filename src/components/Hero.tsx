import Image from 'next/image';
import { CONTACT } from '@/data/portfolio';
import { WhatsAppIcon } from './Icons';

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-grid-bg" aria-hidden="true">
        <span className="plumb-line plumb-v1" />
        <span className="plumb-line plumb-v2" />
        <span className="plumb-line plumb-h1" />
      </div>
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-badge">
            <span className="badge-dot" aria-hidden="true" />
            Personal em Caruaru-PE · Presencial &amp; Consultoria Online
          </p>

          <h1 className="hero-title">
            FORÇA E POSTURA,
            <br />
            MESMO APÓS <span>LESÃO.</span>
          </h1>

          <p className="hero-subtitle">
            Treinamento personalizado baseado em ciência, avaliação postural detalhada e constância — sem dietas malucas. Para quem busca hipertrofia, recomposição corporal, emagrecimento e retorno seguro aos treinos com dor zero.
          </p>

          <div className="hero-ctas">
            <a
              href={CONTACT.whatsappUrl(
                'Olá, Kayk! Vim pelo seu portfólio e quero agendar minha avaliação.'
              )}
              className="btn btn-primary btn-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={20} />
              Agendar Avaliação no WhatsApp
            </a>
            <a href="#resultados" className="btn btn-outline btn-lg">
              Ver Antes e Depois
            </a>
          </div>

          <div className="hero-stats" aria-label="Destaques profissionais">
            <div className="stat-item">
              <strong className="stat-value">+8 ANOS</strong>
              <span className="stat-label">de experiência prática</span>
            </div>
            <div className="stat-divider" aria-hidden="true" />
            <div className="stat-item">
              <strong className="stat-value">AVALIAÇÃO 360°</strong>
              <span className="stat-label">Postural, FMS &amp; VO2 Máx</span>
            </div>
            <div className="stat-divider" aria-hidden="true" />
            <div className="stat-item">
              <strong className="stat-value">TIME KL</strong>
              <span className="stat-label">Presencial &amp; Online</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-frame">
            <span className="corner-mark corner-tl" aria-hidden="true" />
            <span className="corner-mark corner-tr" aria-hidden="true" />
            <span className="corner-mark corner-bl" aria-hidden="true" />
            <span className="corner-mark corner-br" aria-hidden="true" />
            <Image
              src="/images/kayk-hero-outdoor.jpg"
              alt="Kayk Lima em retrato solo ao ar livre vestindo roupa esportiva preta na Reserva Ecológica Serra dos Cavalos em Caruaru"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 440px"
              className="hero-portrait"
            />
            <div className="hero-floating-card">
              <Image
                src="/images/kayk-avatar.jpg"
                alt="Foto de perfil de Kayk Lima"
                width={48}
                height={48}
                className="floating-avatar"
              />
              <div className="floating-info">
                <span className="floating-name">Kayk Lima</span>
                <span className="floating-meta">Life Academia Caruaru &amp; Online</span>
              </div>
              <a
                href={CONTACT.instagramUrl}
                className="floating-handle"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir Instagram @kayklima.personal"
              >
                {CONTACT.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
