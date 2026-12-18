'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { FILTER_TABS, FilterCategory, TRANSFORMATIONS } from '@/data/portfolio';
import { ZoomIcon } from './Icons';
import { useLightbox } from './LightboxProvider';

export function ResultsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const { openLightbox } = useLightbox();

  const gallery = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const visibleItems = TRANSFORMATIONS.filter(
    (item) => activeFilter === 'all' || item.categories.includes(activeFilter)
  );
  const visibleIds = visibleItems.map((item) => item.id);

  function moveTo(position: number) {
    const grid = gallery.current;
    const card = grid?.children[position] as HTMLElement | undefined;
    if (grid && card) grid.scrollTo({ left: card.offsetLeft });
  }

  return (
    <section className="section results-section" id="resultados">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Resultados do Time KL</span>
          <h2 className="section-title">
            ANTES E DEPOIS <span>REAIS</span>
          </h2>
          <p className="section-lead">
            Escolha um objetivo e toque na foto para ver como foi o treino de cada aluno.
          </p>
        </div>

        <div className="filter-bar reveal" role="group" aria-label="Filtrar resultados por objetivo">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                className={`filter-tab${isActive ? ' is-active' : ''}`}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveFilter(tab.id);
                  setIndex(0);
                  gallery.current?.scrollTo({ left: 0, behavior: 'instant' });
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {visibleItems.length > 1 && (
          <div className="gallery-controls">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => moveTo(index - 1)}
              aria-label="Cartão anterior"
            >
              ←
            </button>
            <span aria-live="polite">{index + 1} de {visibleItems.length}</span>
            <button
              type="button"
              disabled={index === visibleItems.length - 1}
              onClick={() => moveTo(index + 1)}
              aria-label="Próximo cartão"
            >
              →
            </button>
          </div>
        )}

        <div
          ref={gallery}
          className="results-grid"
          onScroll={({ currentTarget }) => {
            const second = currentTarget.children[1] as HTMLElement | undefined;
            if (!second?.offsetLeft) return;
            const position = Math.round(currentTarget.scrollLeft / second.offsetLeft);
            setIndex(Math.max(0, Math.min(position, visibleItems.length - 1)));
          }}
        >
          {visibleItems.map((item) => (
            <article key={item.id} className="result-card reveal is-visible">
              <button
                className="result-media"
                type="button"
                onClick={() => openLightbox(item.id, visibleIds)}
                aria-label={`Ampliar análise de ${item.title}`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 50vw, (max-width: 1200px) 33vw, 384px"
                  className="result-media-img"
                />
              </button>

              <div className="result-body">
                <div className="result-meta-row">
                  <span className="result-tag">{item.categoryLabel}</span>
                  <span className="result-metric-badge">{item.metricBadge}</span>
                </div>
                <h3 className="result-title">{item.title}</h3>
                <p className="result-desc">{item.shortDesc}</p>
                <div className="result-footer">
                  <button
                    className="text-link"
                    type="button"
                    onClick={() => openLightbox(item.id, visibleIds)}
                  >
                    <ZoomIcon /> Ver detalhes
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
