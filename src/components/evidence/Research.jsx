/* ===================================================================
   ANUPRIYA R | RESEARCH & PUBLICATIONS
   Category 14: Academic Inquiries & Technical Prototypes
   =================================================================== */

import React, { useState } from 'react';
import { Lightbulb, ExternalLink, Download } from 'lucide-react';
import { researchData } from '../../data/evidence';
import DocumentViewerModal from '../layout/DocumentViewerModal';
import GlowingShadow from '../ui/GlowingShadow';

export default function Research() {
  const [selectedDoc, setSelectedDoc] = useState(null);
  const item = researchData[0];

  return (
    <section id="research" className="section-wrapper" aria-label="Research and Publications">
      <div className="container">
        <div className="section-label">14 // RESEARCH &amp; INQUIRY</div>
        <h2 className="section-title">Academic Research &amp; Prototyping</h2>
        <p className="section-subtitle">
          Exploration into edge-AI natural language interfaces and IoT microcontroller integration for responsive smart living environments.
        </p>

        <GlowingShadow style={{ maxWidth: '860px' }}>
          <div className="surface-card">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px',
            flexWrap: 'wrap',
            gap: '10px'
          }}>
            <span className="verify-status">
              <span className="verify-dot" />
              <span>{item.status}</span>
            </span>
            <span className="badge-tag">APPLIED AI &amp; IOT</span>
          </div>

          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.4rem',
            color: 'var(--text-primary)',
            marginBottom: '6px'
          }}>
            {item.title}
          </h3>

          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.82rem',
            color: 'var(--accent-warm)',
            marginBottom: '14px'
          }}>
            Domain: {item.domain}
          </div>

          <p style={{
            fontSize: '0.94rem',
            color: 'var(--text-secondary)',
            lineHeight: '1.7',
            marginBottom: '20px'
          }}>
            {item.summary}
          </p>

          <div style={{ marginBottom: '24px' }}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              color: 'var(--text-muted)',
              marginBottom: '8px'
            }}>
              PROTOTYPE TECHNOLOGIES:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {item.technologies.map((t) => (
                <span key={t} className="badge-tag">{t}</span>
              ))}
            </div>
          </div>

          <button
            onClick={() => setSelectedDoc({
              title: item.title,
              issuer: 'Academic Inquiry Dossier',
              category: 'RESEARCH ABSTRACT',
              description: item.summary,
              documentPath: item.documentPath
            })}
            className="btn-secondary btn-sm"
          >
            <ExternalLink size={13} />
            <span>VIEW RESEARCH ABSTRACT</span>
          </button>
        </div>
      </GlowingShadow>
    </div>

      {selectedDoc && (
        <DocumentViewerModal
          doc={selectedDoc}
          onClose={() => setSelectedDoc(null)}
        />
      )}
    </section>
  );
}
