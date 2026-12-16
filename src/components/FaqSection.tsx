'use client';

import { useState } from 'react';
import { FAQ_ITEMS } from '@/data/portfolio';
import { PlusIcon } from './Icons';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section faq-section" id="faq">
      <div className="container container-narrow">
        <div className="section-header reveal">
          <span className="section-eyebrow">Dúvidas Frequentes</span>
          <h2 className="section-title">
            PERGUNTAS <span>COMUNS</span>
          </h2>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="faq-item reveal">
                <button
                  className="faq-trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={item.id}
                  onClick={() => toggleItem(item.id)}
                >
                  <span>{item.question}</span>
                  <PlusIcon className="faq-icon" />
                </button>
                {isOpen && (
                  <div className="faq-panel" id={item.id}>
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
