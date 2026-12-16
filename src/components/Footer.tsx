import { CONTACT } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <strong>KAYK LIMA · PERSONAL TRAINER</strong>
          <span>{CONTACT.locationSummary} · Time KL</span>
        </div>
        <div className="footer-links">
          <a href="#resultados">Resultados</a>
          <a href="#sobre">Sobre</a>
          <a href="#metodologia">Metodologia</a>
          <a href="#servicos">Serviços</a>
          <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
