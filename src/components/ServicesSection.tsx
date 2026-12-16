import { SERVICES } from '@/data/portfolio';

export function ServicesSection() {
  return (
    <section className="section services-section" id="servicos">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Como posso te acompanhar</span>
          <h2 className="section-title">
            PLANOS E <span>ATENDIMENTO</span>
          </h2>
          <p className="section-lead">
            Escolha o formato ideal para a sua rotina — presencial em Caruaru-PE ou consultoria online de qualquer lugar do Brasil.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((plan) => (
            <article
              key={plan.id}
              className={`service-card${plan.featured ? ' is-featured' : ''} reveal`}
            >
              <span
                className={`service-badge${plan.featured ? '' : ' service-badge-muted'}`}
              >
                {plan.badge}
              </span>
              <h3>{plan.title}</h3>
              <p className="service-subtitle">{plan.subtitle}</p>
              <ul className="service-list">
                {plan.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
              <a
                href={plan.whatsappHref}
                className={`btn ${plan.featured ? 'btn-primary' : 'btn-outline'} btn-block`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {plan.ctaLabel}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
