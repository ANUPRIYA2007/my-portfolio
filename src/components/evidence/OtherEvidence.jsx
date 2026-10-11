/* ===================================================================
   ANUPRIYA R | OTHER EVIDENCE
   Category 16: Supplemental Technical & Academic Dossier
   =================================================================== */

import React from 'react';
import { Bookmark, FileCheck2 } from 'lucide-react';
import { otherEvidenceData } from '../../data/evidence';
import GlowingShadow from '../ui/GlowingShadow';

export default function OtherEvidence() {
  return (
    <section id="other-evidence" className="section-wrapper" aria-label="Other Evidence">
      <div className="container">
        <div className="section-label">16 // SUPPLEMENTAL EVIDENCE</div>
        <h2 className="section-title">Institutional Portfolio Dossier</h2>
        <p className="section-subtitle">
          Supplementary verified records encompassing continuous open-source version control workflows and cross-domain engineering applications.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '22px' }}>
          {otherEvidenceData.map((item, i) => (
            <GlowingShadow key={i}>
              <div className="surface-card">
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '10px'
                }}>
                  <Bookmark size={18} style={{ color: 'var(--accent-warm)' }} />
                  <span className="badge-tag">{item.category}</span>
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  color: 'var(--text-primary)',
                  marginBottom: '8px'
                }}>
                  {item.title}
                </h3>

                <p style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.65'
                }}>
                  {item.description}
                </p>
              </div>
            </GlowingShadow>
          ))}
        </div>
      </div>
    </section>
  );
}

