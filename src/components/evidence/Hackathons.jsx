/* ===================================================================
   ANUPRIYA R | HACKATHONS & COMPETITIONS
   Category 09: Verified Competitive Coding & Hackathons
   =================================================================== */

import React, { useState } from 'react';
import { Trophy, ExternalLink } from 'lucide-react';
import { hackathonsData } from '../../data/evidence';
import DocumentViewerModal from '../layout/DocumentViewerModal';
import GlowingShadow from '../ui/GlowingShadow';

export default function Hackathons() {
  const [selectedDoc, setSelectedDoc] = useState(null);

  return (
    <section id="hackathons" className="section-wrapper" aria-label="Hackathons and Competitions">
      <div className="container">
        <div className="section-label">09 // COMPETITIVE EVENTS</div>
        <h2 className="section-title">Hackathons &amp; Technical Competitions</h2>
        <p className="section-subtitle">
          Verified participation and finalist recognitions in regional and national technical hackathons.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '22px' }}>
          {hackathonsData.map((hack) => (
            <GlowingShadow key={hack.id}>
              <div className="surface-card">
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <span className="verify-status">
                    <span className="verify-dot" />
                    <span>{hack.result}</span>
                  </span>
                  <span className="badge-tag">{hack.year}</span>
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  color: 'var(--text-primary)',
                  marginBottom: '4px'
                }}>
                  {hack.name}
                </h3>

                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--accent-warm)',
                  marginBottom: '12px'
                }}>
                  {hack.organizer}
                </div>

                <p style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.6',
                  marginBottom: '18px'
                }}>
                  {hack.description}
                </p>

                <button
                  onClick={() => setSelectedDoc({
                    title: `${hack.name} — ${hack.result}`,
                    issuer: hack.organizer,
                    year: hack.year,
                    category: 'HACKATHON CERTIFICATE',
                    description: `Official finalist certificate for ${hack.name} organized by ${hack.organizer}.`,
                    documentPath: hack.documentPath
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
