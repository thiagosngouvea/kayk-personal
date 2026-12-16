import Image from 'next/image';
import { METHODOLOGY_STEPS } from '@/data/portfolio';

export function MethodologySection() {
  return (
    <section className="section methodology-section" id="metodologia">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Protocolo Time KL</span>
          <h2 className="section-title">
            AVALIAÇÃO FÍSICA E DO <span>MOVIMENTO</span>
          </h2>
          <p className="section-lead">
            Nenhum treino começa no escuro. Antes de prescrever cargas ou exercícios, mapeamos como seu corpo se move, onde há assimetrias e qual é a sua capacidade atual.
          </p>
        </div>

        <div className="methodology-grid">
          <div className="methodology-photo-wrap reveal">
            <Image
              src="/images/kayk-coaching.jpg"
              alt="Kayk Lima vestindo camisa Personal Trainer orientando aluno em exercício de polia na academia"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="methodology-photo-img"
            />
            <div className="methodology-caption">
              <strong>Acompanhamento técnico de perto</strong>
              <span>Ajuste biomecânico, controle de cadência e segurança articular em cada série.</span>
            </div>
          </div>

          <div className="steps-list">
            {METHODOLOGY_STEPS.map((step) => (
              <div key={step.number} className="step-card reveal">
                <span className="step-number">{step.number}</span>
                <div className="step-body">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
