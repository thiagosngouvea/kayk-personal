import { AboutSection } from '@/components/AboutSection';
import { CtaBanner } from '@/components/CtaBanner';
import { FaqSection } from '@/components/FaqSection';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { LightboxProvider } from '@/components/LightboxProvider';
import { MethodologySection } from '@/components/MethodologySection';
import { ResultsSection } from '@/components/ResultsSection';
import { ScrollRevealEffect } from '@/components/ScrollRevealEffect';
import { ServicesSection } from '@/components/ServicesSection';
import { SpecialtiesStrip } from '@/components/SpecialtiesStrip';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { WhatsAppFab } from '@/components/WhatsAppFab';

export default function HomePage() {
  return (
    <LightboxProvider>
      <ScrollRevealEffect />
      <a className="skip-link" href="#conteudo-principal">
        Pular para o conteúdo principal
      </a>
      <Header />
      <main id="conteudo-principal">
        <Hero />
        <SpecialtiesStrip />
        <ResultsSection />
        <AboutSection />
        <MethodologySection />
        <ServicesSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaBanner />
      </main>
      <Footer />
      <WhatsAppFab />
    </LightboxProvider>
  );
}
