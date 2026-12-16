import { FEATURED_TESTIMONIAL, TESTIMONIALS } from '@/data/portfolio';

export function TestimonialsSection() {
  return (
    <section className="section testimonials-section" id="depoimentos">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Voz de quem treina no Time KL</span>
          <h2 className="section-title">
            DEPOIMENTOS E <span>REABILITAÇÃO</span>
          </h2>
        </div>

        <div className="testimonials-layout">
          <article className="testimonial-featured reveal">
            <div className="testimonial-tag">{FEATURED_TESTIMONIAL.tag}</div>
            <blockquote className="testimonial-quote-lg">
              {FEATURED_TESTIMONIAL.quote}
            </blockquote>
            <div className="testimonial-author-row">
              <div>
                <strong>{FEATURED_TESTIMONIAL.author}</strong>
                <span>{FEATURED_TESTIMONIAL.context}</span>
              </div>
              <a
                href={FEATURED_TESTIMONIAL.igUrl}
                className="ig-post-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver caso no Instagram ↗
              </a>
            </div>
          </article>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((item) => (
              <article key={item.author} className="testimonial-card reveal">
                <p>{item.quote}</p>
                <footer>
                  <strong>{item.author}</strong>
                  <span>{item.role}</span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
