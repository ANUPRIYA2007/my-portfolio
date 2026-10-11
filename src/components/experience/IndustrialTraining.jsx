/* ===================================================================
   ANUPRIYA R | INDUSTRIAL TRAINING COMPONENT
   Category 08: Institutional Industrial Exposure & Formal Training
   =================================================================== */

import React from 'react';
import { industrialTrainingData } from '../../data/experience';
import GlowingShadow from '../ui/GlowingShadow';

export default function IndustrialTraining() {
  const training = industrialTrainingData[0];

  return (
    <section id="training" className="section-wrapper" aria-label="Industrial Training">
      <div className="container">
        <div className="section-label">08 // INDUSTRIAL TRAINING</div>
        <h2 className="section-title">Industrial Exposure &amp; Technical Immersion</h2>
        <p className="section-subtitle">
          Dedicated category fulfilling mandatory college portfolio requirement 08 for formal technical training and industry partner exposure.
        </p>

        <GlowingShadow>
          <div className="surface-card">
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px',
              flexWrap: 'wrap',
              gap: '10px'
            }}>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                color: 'var(--text-primary)'
              }}>
                {training.title}
              </h3>
              <span className="badge-tag">{training.period}</span>
            </div>

            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              color: 'var(--accent-warm)',
              marginBottom: '12px'
            }}>
              {training.organization}
            </div>

            <p style={{
              fontSize: '0.92rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.65',
              marginBottom: '16px'
            }}>
              {training.scope}
            </p>

            <div style={{
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
              borderTop: '1px solid rgba(53, 49, 53, 0.4)',
              paddingTop: '12px'
            }}>
              <em>{training.note}</em>
            </div>
          </div>
        </GlowingShadow>
      </div>
    </section>
  );
}

