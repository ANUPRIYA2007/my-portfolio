/* ===================================================================
   ANUPRIYA R | APTITUDE & EMPLOYABILITY SCORES
   Category 11: College-Required AMCAT Assessment Compliance
   =================================================================== */

import React from 'react';
import { ShieldCheck, Lock, CheckCircle2 } from 'lucide-react';
import { aptitudeScoresData } from '../../data/evidence';
import GlowingShadow from '../ui/GlowingShadow';

export default function AptitudeScores() {
  return (
    <section id="aptitude" className="section-wrapper" aria-label="Aptitude Scores">
      <div className="container">
        <div className="section-label">11 // APTITUDE &amp; EMPLOYABILITY ASSESSMENT</div>
        <h2 className="section-title">Institutional Assessment Compliance</h2>
        <p className="section-subtitle">
          Dedicated category fulfilling college portfolio requirement 11 for standardized employability benchmarks.
        </p>

        <GlowingShadow style={{ maxWidth: '860px' }}>
          <div className="surface-card">
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '16px'
            }}>
              <ShieldCheck size={24} style={{ color: 'var(--accent-warm)' }} />
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                color: 'var(--text-primary)'
              }}>
                {aptitudeScoresData.assessment}
              </h3>
            </div>

            <p style={{
              fontSize: '0.92rem',
              color: 'var(--text-secondary)',
              lineHeight: '1.7',
              marginBottom: '20px'
            }}>
              {aptitudeScoresData.notice}
            </p>

            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              letterSpacing: '0.1em',
              color: 'var(--accent-warm)',
              marginBottom: '12px'
            }}>
              EVALUATED COMPETENCY DOMAINS:
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px', marginBottom: '20px' }}>
              {aptitudeScoresData.verifiedComponents.map((comp, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={14} style={{ color: '#10B981', flexShrink: 0 }} />
                  <span>{comp}</span>
                </div>
              ))}
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              borderTop: '1px solid rgba(53, 49, 53, 0.4)',
              paddingTop: '12px'
            }}>
              <Lock size={13} />
              <span>Full encrypted score transcript is archived for college placement evaluation upon request.</span>
            </div>
          </div>
        </GlowingShadow>
      </div>
    </section>
  );
}

