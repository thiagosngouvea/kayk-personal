'use client';

import { useEffect, useRef, useState } from 'react';
import { CONTACT } from '@/data/portfolio';
import { BrandEmblem, WhatsAppIcon } from './Icons';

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
  const toggleRef = useRef<HTMLButtonElement>(null);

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
    if (!menuOpen) return;

    document.body.classList.add('menu-open');
    const desktop = window.matchMedia('(min-width: 1025px)');
    const closeMenu = () => setMenuOpen(false);
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
        toggleRef.current?.focus();
      }
    };
    const background = document.querySelectorAll<HTMLElement>(
      'main, .site-footer, .whatsapp-fab, .skip-link'
    );
    background.forEach((element) => (element.inert = true));
    desktop.addEventListener('change', closeMenu);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.classList.remove('menu-open');
      background.forEach((element) => (element.inert = false));
      desktop.removeEventListener('change', closeMenu);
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
            onClick={() => setMenuOpen(false)}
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
              aria-label="Agendar avaliação pelo WhatsApp"
              onClick={() => setMenuOpen(false)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>Agendar Avaliação</span>
            </a>
            <button
              ref={toggleRef}
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? 'mobile-drawer' : undefined}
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
