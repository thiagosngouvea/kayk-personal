'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ALL_LIGHTBOX_CASES, CONTACT, TRANSFORMATIONS } from '@/data/portfolio';
import { CloseIcon } from './Icons';

interface LightboxContextValue {
  openLightbox: (id: string, visibleIds?: string[]) => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useLightbox(): LightboxContextValue {
  const ctx = useContext(LightboxContext);
  if (!ctx) {
    throw new Error('useLightbox must be used inside LightboxProvider');
  }
  return ctx;
}

const DEFAULT_IDS = TRANSFORMATIONS.map((t) => t.id);

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [navIds, setNavIds] = useState<string[]>(DEFAULT_IDS);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const openLightbox = useCallback((id: string, visibleIds?: string[]) => {
    if (!ALL_LIGHTBOX_CASES[id]) return;
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    if (visibleIds && visibleIds.length > 0) {
      setNavIds(visibleIds);
    } else if (id === 'kayk') {
      setNavIds(Object.keys(ALL_LIGHTBOX_CASES));
    } else {
      setNavIds(DEFAULT_IDS);
    }
    setActiveId(id);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveId(null);
    const prevEl = lastFocusRef.current;
    if (prevEl && typeof prevEl.focus === 'function') {
      requestAnimationFrame(() => prevEl.focus());
    }
  }, []);

  const stepLightbox = useCallback(
    (direction: -1 | 1) => {
      if (!activeId || navIds.length === 0) return;
      const idx = navIds.indexOf(activeId);
      if (idx === -1) return;
      const nextIdx = (idx + direction + navIds.length) % navIds.length;
      setActiveId(navIds[nextIdx]);
    },
    [activeId, navIds]
  );

  useEffect(() => {
    if (!activeId) {
      document.body.classList.remove('modal-open');
      return;
    }

    document.body.classList.add('modal-open');
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        stepLightbox(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeId, closeLightbox, stepLightbox]);

  const currentItem = activeId ? ALL_LIGHTBOX_CASES[activeId] : null;
  const showNav = navIds.length > 1;

  return (
    <LightboxContext.Provider value={{ openLightbox }}>
      {children}

      {currentItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <div className="lightbox-backdrop" onClick={closeLightbox} />
          <div className="lightbox-dialog">
            <button
              ref={closeButtonRef}
              className="lightbox-close"
              type="button"
              onClick={closeLightbox}
              aria-label="Fechar análise ampliada"
            >
              <CloseIcon />
            </button>

            <div className="lightbox-content">
              <div className="lightbox-media">
                <Image
                  src={currentItem.image}
                  alt={currentItem.alt}
                  width={1080}
                  height={1350}
                  className="lightbox-image"
                  priority
                />
              </div>
              <div className="lightbox-details">
                <div className="lightbox-badges">
                  <span className="result-tag">{currentItem.categoryLabel}</span>
                  <span className="result-metric-inline">{currentItem.metricFull}</span>
                </div>

                <h3 id="lightbox-title">{currentItem.title}</h3>
                <p className="lightbox-summary">{currentItem.summary}</p>

                <div className="lightbox-protocol">
                  <strong>Foco do protocolo</strong>
                  <p>{currentItem.protocol}</p>
                </div>

                {currentItem.quote && (
                  <blockquote className="lightbox-quote">{currentItem.quote}</blockquote>
                )}

                <div className="lightbox-actions">
                  <a
                    href={currentItem.igUrl}
                    className="btn btn-outline btn-sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver post original no Instagram ↗
                  </a>
                  <a
                    href={CONTACT.whatsappUrl(
                      'Olá, Kayk! Vi os resultados do Time KL e quero agendar minha avaliação.'
                    )}
                    className="btn btn-primary btn-sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Quero um resultado assim
                  </a>
                </div>

                {showNav && (
                  <div className="lightbox-nav">
                    <button
                      type="button"
                      className="lightbox-nav-btn"
                      onClick={() => stepLightbox(-1)}
                      aria-label="Resultado anterior"
                    >
                      ← Anterior
                    </button>
                    <button
                      type="button"
                      className="lightbox-nav-btn"
                      onClick={() => stepLightbox(1)}
                      aria-label="Próximo resultado"
                    >
                      Próximo →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}
