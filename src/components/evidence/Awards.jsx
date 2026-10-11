/* ===================================================================
   ANUPRIYA R | AWARDS & ACHIEVEMENTS
   Category 15: Academic, Technical & Athletic Honors
   =================================================================== */

import React, { useState } from 'react';
import { Award, Medal, Trophy, ExternalLink } from 'lucide-react';
import { awardsData } from '../../data/evidence';
import DocumentViewerModal from '../layout/DocumentViewerModal';

export default function Awards() {
  const [selectedDoc, setSelectedDoc] = useState(null);

  const getAwardIcon = (id) => {
    switch (id) {
      case 'rhp-student': return <Trophy size={22} style={{ color: 'var(--accent-warm)' }} />;
      case 'gold-tt': return <Medal size={22} style={{ color: '#D6C7A8' }} />;
      case 'gold-yoga': return <Medal size={22} style={{ color: '#D6C7A8' }} />;
      default: return <Award size={22} />;
    }
  };

  return (
    <section id="achievements" className="section-wrapper" aria-label="Awards and Achievements">
      <div className="container">
        <div className="section-label">15 // HONORS &amp; RECOGNITIONS</div>
        <h2 className="section-title">Awards &amp; Institutional Achievements</h2>
        <p className="section-subtitle">
          Distinguished recognitions across academic excellence, technical competition standings, and inter-collegiate athletics.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '22px' }}>
          {awardsData.map((award) => (
            <div key={award.id} className="surface-card">
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px'
              }}>
                <div>{getAwardIcon(award.id)}</div>
                <span className="badge-tag">{award.category}</span>
              </div>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.22rem',
                color: 'var(--text-primary)',
                marginBottom: '4px'
              }}>
                {award.title}
              </h3>

              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--accent-warm)',
                marginBottom: '12px'
              }}>
                {award.issuer}
              </div>

              <p style={{
                fontSize: '0.9rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.6',
                marginBottom: '18px'
              }}>
                {award.description}
              </p>

              <button
                onClick={() => setSelectedDoc({
                  title: award.title,
                  issuer: award.issuer,
                  category: award.category,
                  description: award.description,
                  documentPath: award.documentPath
                })}
                className="btn-secondary btn-sm"
              >
                <ExternalLink size={13} />
                <span>VIEW AWARD EVIDENCE</span>
              </button>
            </div>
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
