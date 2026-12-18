import Image from 'next/image';
import { CoachEvolutionButton } from './CoachEvolutionButton';

export function AboutSection() {
  return (
    <section className="section about-section" id="sobre">
      <div className="container">
        <div className="about-grid">
          <div className="about-gallery reveal">
            <div className="about-photo-main">
              <Image
                src="/images/kayk-sunset.jpg"
                alt="Retrato editorial de Kayk Lima ao pôr do sol com vista da cidade ao fundo"
                fill
                sizes="(max-width: 1024px) 55vw, 320px"
                className="about-photo-img"
              />
            </div>
            <div className="about-photo-secondary">
              <Image
                src="/images/kayk-gym-solo.webp"
                alt="Kayk Lima em retrato solo na academia após treino"
                fill
                sizes="(max-width: 1024px) 42vw, 240px"
                className="about-photo-img"
              />
            </div>
            <div className="about-credential-card">
              <div className="credential-thumb-wrap">
                <Image
                  src="/images/kayk-curso-joelho.jpg"
                  alt="Kayk Lima no curso de Treinamento de Força na Reabilitação do Joelho na UNINASSAU"
                  fill
                  sizes="78px"
                  className="credential-thumb"
                />
              </div>
              <div className="credential-copy">
                <span className="credential-eyebrow">Capacitação Contínua</span>
                <strong>Reabilitação do Joelho · UNINASSAU</strong>
                <p>
                  Ciência, movimento e atualização constante para atender individualidades e históricos de lesão.
                </p>
              </div>
            </div>
          </div>

          <div className="about-content reveal">
            <span className="section-eyebrow">Quem orienta seus treinos</span>
            <h2 className="section-title">
              CIÊNCIA, MOVIMENTO E <span>PROPÓSITO</span>
            </h2>

            <p className="about-text">
              Com mais de 8 anos de atuação prática em Caruaru-PE, minha missão como educador físico vai além de contar repetições. Cada aluno chega com uma história, uma rotina e, muitas vezes, dores ou receios após lesões — e é exatamente aí que a individualização faz diferença.
            </p>

            <blockquote className="about-quote">
              “Como educador físico, sei que minha função vai além de ensinar exercícios. Ajudo meus alunos a construírem confiança, a superarem desafios e a entenderem a importância de cuidar do corpo e da mente. Vocês são mais que alunos, são todos My friends!”
            </blockquote>

            <div className="about-highlights">
              <div className="highlight-pill">
                <strong>Caruaru-PE</strong>
                <span>Atendimento na Life Academia</span>
              </div>
              <div className="highlight-pill">
                <strong>Pós-Lesão &amp; Postura</strong>
                <span>Joelho, ombro, tornozelo e coluna</span>
              </div>
              <div className="highlight-pill">
                <strong>Base em Evidências</strong>
                <span>Sem protocolos genéricos</span>
              </div>
            </div>

            <div className="coach-evolution-card">
              <CoachEvolutionButton />
              <div className="coach-evolution-info">
                <span className="evolution-eyebrow">Na Pele · A Evolução do Treinador</span>
                <h3>De 98 kg para 88 kg em 8 meses</h3>
                <p>
                  Antes de cobrar disciplina dos alunos, vivi o processo na prática: eliminei{' '}
                  <strong>14,47 kg de gordura</strong> e ganhei <strong>7,03 kg de massa muscular</strong> com organização da rotina, ajuste alimentar e treino de força intenso.
                </p>
                <div className="pillars-row">
                  <span>Organização</span>
                  <span>Constância</span>
                  <span>Paciência</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
