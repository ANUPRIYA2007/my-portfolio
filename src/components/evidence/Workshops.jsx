/* ===================================================================
   ANUPRIYA R | WORKSHOPS & TECHNICAL SEMINARS
   Category 13: Continuous Academic Immersion & Technical Training
   =================================================================== */

import React, { useState } from 'react';
import { Presentation, ExternalLink } from 'lucide-react';
import { workshopsData } from '../../data/evidence';
import DocumentViewerModal from '../layout/DocumentViewerModal';
import GlowingShadow from '../ui/GlowingShadow';

export default function Workshops() {
  const [selectedDoc, setSelectedDoc] = useState(null);

  return (
    <section id="workshops" className="section-wrapper" aria-label="Workshops and Seminars">
      <div className="container">
        <div className="section-label">13 // KNOWLEDGE IMMERSION</div>
        <h2 className="section-title">Workshops, Seminars &amp; Conferences</h2>
        <p className="section-subtitle">
          Specialized technical seminars covering Generative AI, cloud-native microservices, and modern web architectures.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '22px' }}>
          {workshopsData.map((ws) => (
            <GlowingShadow key={ws.id}>
              <div className="surface-card">
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '10px'
                }}>
                  <span className="badge-tag">{ws.year}</span>
                  <span className="verify-status">
                    <span className="verify-dot" />
                    <span>ATTENDANCE VERIFIED</span>
                  </span>
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  color: 'var(--text-primary)',
                  marginBottom: '4px'
                }}>
                  {ws.title}
                </h3>

                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--accent-warm)',
                  marginBottom: '12px'
                }}>
                  {ws.provider}
                </div>

                <p style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.6',
                  marginBottom: '16px'
                }}>
                  {ws.topic}
                </p>

                <button
                  onClick={() => setSelectedDoc({
                    title: ws.title,
                    issuer: ws.provider,
                    year: ws.year,
                    category: 'WORKSHOP CERTIFICATE',
                    description: `Certificate of participation for ${ws.title} conducted by ${ws.provider}.`,
                    documentPath: ws.documentPath
                  })}
                  className="btn-secondary btn-sm"
                >
                  <ExternalLink size={13} />
                  <span>VIEW CERTIFICATE</span>
                </button>
              </div>
            </GlowingShadow>
          ))}
        </div>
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
