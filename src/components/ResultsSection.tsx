'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { FILTER_TABS, FilterCategory, TRANSFORMATIONS } from '@/data/portfolio';
import { ZoomIcon } from './Icons';
import { useLightbox } from './LightboxProvider';

export function ResultsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const { openLightbox } = useLightbox();

  const visibleItems = useMemo(() => {
    if (activeFilter === 'all') return TRANSFORMATIONS;
    return TRANSFORMATIONS.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter]);

  const visibleIds = useMemo(() => visibleItems.map((item) => item.id), [visibleItems]);

  return (
    <section className="section results-section" id="resultados">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Resultados do Time KL</span>
          <h2 className="section-title">
            ANTES E DEPOIS <span>REAIS</span>
          </h2>
          <p className="section-lead">
            Cada evolução abaixo é fruto de avaliação individualizada, treino inteligente e constância. Clique em qualquer comparativo para ampliar a análise completa.
          </p>
        </div>

        <div className="filter-bar reveal" role="tablist" aria-label="Filtrar resultados por objetivo">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                className={`filter-tab${isActive ? ' is-active' : ''}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="results-grid">
          {visibleItems.map((item) => (
            <article key={item.id} className="result-card reveal is-visible">
              <div className="result-media">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="result-media-img"
                />
                <span className="result-metric-badge">{item.metricBadge}</span>
                <button
                  className="result-zoom-btn"
                  type="button"
                  onClick={() => openLightbox(item.id, visibleIds)}
                  aria-label={`Ampliar análise da evolução de ${item.title}`}
                >
                  <ZoomIcon />
                  Ampliar análise
                </button>
              </div>

              <div className="result-body">
                <div className="result-meta-row">
                  <span className="result-tag">{item.categoryLabel}</span>
                  <span className="result-numbers">{item.numbersLabel}</span>
                </div>
                <h3 className="result-title">{item.title}</h3>
                <p className="result-desc">{item.shortDesc}</p>
                <div className="result-footer">
                  <button
                    className="text-link"
                    type="button"
                    onClick={() => openLightbox(item.id, visibleIds)}
                  >
                    Ver detalhes
                  </button>
                  <a
                    href={item.igUrl}
                    className="ig-post-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Post no Instagram ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
