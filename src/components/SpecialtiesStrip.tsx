import React from 'react';
import { SPECIALTIES } from '@/data/portfolio';

export function SpecialtiesStrip() {
  return (
    <section className="specialties-strip" aria-label="Especialidades de treinamento">
      <div className="container">
        <ul className="specialties-list">
          {SPECIALTIES.map((item, idx) => (
            <React.Fragment key={item}>
              {idx > 0 && (
                <li aria-hidden="true" className="sep">
                  ·
                </li>
              )}
              <li>{item}</li>
            </React.Fragment>
          ))}
        </ul>
      </div>
    </section>
  );
}
