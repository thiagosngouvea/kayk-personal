'use client';

import Image from 'next/image';
import { COACH_EVOLUTION } from '@/data/portfolio';
import { useLightbox } from './LightboxProvider';

export function CoachEvolutionButton() {
  const { openLightbox } = useLightbox();

  return (
    <button
      className="coach-evolution-media"
      type="button"
      onClick={() => openLightbox(COACH_EVOLUTION.id)}
      aria-label="Ampliar transformação pessoal de Kayk Lima"
    >
      <Image
        src={COACH_EVOLUTION.image}
        alt={COACH_EVOLUTION.alt}
        fill
        sizes="(max-width: 768px) 240px, 168px"
        className="coach-evolution-img"
      />
      <span className="zoom-chip">Ampliar</span>
    </button>
  );
}
