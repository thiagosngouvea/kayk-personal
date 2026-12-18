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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const openLightbox = useCallback((id: string, visibleIds?: string[]) => {
    if (!ALL_LIGHTBOX_CASES[id]) return;
    if (visibleIds && visibleIds.length > 0) {
      setNavIds(visibleIds);
    } else if (id === 'kayk') {
      setNavIds(Object.keys(ALL_LIGHTBOX_CASES));
    } else {
      setNavIds(DEFAULT_IDS);
    }
    setActiveId(id);
  }, []);

  const stepLightbox = useCallback(
    (direction: -1 | 1) => {
      if (!activeId || navIds.length === 0) return;
      const idx = navIds.indexOf(activeId);
      if (idx === -1) return;
      const nextIdx = (idx + direction + navIds.length) % navIds.length;
      contentRef.current?.scrollTo({ top: 0 });
      setActiveId(navIds[nextIdx]);
    },
    [activeId, navIds]
  );

  const isOpen = activeId !== null;
  useEffect(() => {
    if (!isOpen) return;
    dialogRef.current?.showModal();
    document.body.classList.add('modal-open');
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [isOpen]);

  const currentItem = activeId ? ALL_LIGHTBOX_CASES[activeId] : null;
  const showNav = navIds.length > 1;

  return (
    <LightboxContext.Provider value={{ openLightbox }}>
      {children}

      {currentItem && (
        <dialog
          ref={dialogRef}
          className="lightbox"
          aria-labelledby="lightbox-title"
          onClose={() => setActiveId(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') stepLightbox(-1);
            if (event.key === 'ArrowRight') stepLightbox(1);
          }}
        >
          <div className="lightbox-toolbar">
            {showNav && (
              <div className="lightbox-nav">
                <button
                  type="button"
                  className="lightbox-nav-btn"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Resultado anterior"
                >
                  ←
                </button>
                <span aria-live="polite">{navIds.indexOf(currentItem.id) + 1} de {navIds.length}</span>
                <button
                  type="button"
                  className="lightbox-nav-btn"
                  onClick={() => stepLightbox(1)}
                  aria-label="Próximo resultado"
                >
                  →
                </button>
              </div>
            )}
            <button
              className="lightbox-close"
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Fechar análise ampliada"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="lightbox-dialog" ref={contentRef}>
            <div className="lightbox-content">
              <div
                className="lightbox-media"
                onTouchStart={({ touches }) => {
                  touchStart.current = touches.length === 1
                    ? { x: touches[0].clientX, y: touches[0].clientY }
                    : null;
                }}
                onTouchEnd={({ changedTouches }) => {
                  const start = touchStart.current;
                  touchStart.current = null;
                  if (!start || !showNav || (window.visualViewport?.scale ?? 1) > 1) return;
                  const dx = changedTouches[0].clientX - start.x;
                  const dy = changedTouches[0].clientY - start.y;
                  if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) {
                    stepLightbox(dx < 0 ? 1 : -1);
                  }
                }}
              >
                <Image
                  src={currentItem.image}
                  alt={currentItem.alt}
                  width={1080}
                  height={1080}
                  sizes="(max-width: 520px) 100vw, 520px"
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
              </div>
            </div>
          </div>
        </dialog>
      )}
    </LightboxContext.Provider>
  );
}
