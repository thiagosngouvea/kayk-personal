'use client';

import React, { useEffect, useState } from 'react';
import { CONTACT } from '@/data/portfolio';
import { BrandEmblem } from './Icons';

const NAV_ITEMS = [
  { id: 'resultados', label: 'Resultados' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'metodologia', label: 'Metodologia' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'depoimentos', label: 'Depoimentos' },
  { id: 'faq', label: 'FAQ' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    if (!menuOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const ctaHref = CONTACT.whatsappUrl(
    'Olá, Kayk! Gostaria de agendar minha avaliação física.'
  );

  return (
    <>
      <header className={`site-header${scrolled ? ' scrolled' : ''}`} id="site-header">
        <div className="container header-inner">
          <a
            href="#inicio"
            className="brand-logo"
            aria-label="Kayk Lima Personal Trainer — Ir para o início"
          >
            <BrandEmblem className="brand-emblem" />
            <span className="brand-text">
              <span className="brand-name">{CONTACT.brandName}</span>
              <span className="brand-sub">{CONTACT.brandSub}</span>
            </span>
          </a>

          <nav className="main-nav" aria-label="Navegação principal">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a
              href={ctaHref}
              className="btn btn-primary btn-sm header-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Agendar Avaliação
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="menu-bar" />
              <span className="menu-bar" />
              <span className="menu-bar" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer" id="mobile-drawer">
          <nav aria-label="Navegação mobile">
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="mobile-nav-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={ctaHref}
              className="btn btn-primary btn-block"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Agendar Avaliação no WhatsApp
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
