/* ===================================================================
   ANUPRIYA R | INTERNSHIP COMPONENT
   Category 07: Industry Internships & Technical Workshops
   =================================================================== */

import React, { useState } from 'react';
import { Briefcase, ExternalLink, Calendar, CheckCircle } from 'lucide-react';
import { internshipsData } from '../../data/experience';
import DocumentViewerModal from '../layout/DocumentViewerModal';
import GlowingShadow from '../ui/GlowingShadow';

export default function Internship() {
  const [selectedDoc, setSelectedDoc] = useState(null);

  return (
    <section id="experience" className="section-wrapper" aria-label="Internship Experience">
      <div className="container">
        <div className="section-label">07 // INDUSTRY INTERNSHIPS &amp; WORKSHOPS</div>
        <h2 className="section-title">Professional Internships &amp; Practical Training</h2>
        <p className="section-subtitle">
          Hands-on enterprise software engineering engagements at Infosys, ServiceNow, GUVI Geek Network (HCL Group), and InternPe.
        </p>

        <div className="timeline-track">
          {internshipsData.map((item) => (
            <GlowingShadow key={item.id}>
              <div className="timeline-entry">
                <div>
                  <div className="timeline-period">{item.duration}</div>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    color: 'var(--text-muted)',
                    marginTop: '6px'
                  }}>
                    {item.status}
                  </div>
                  {item.badge && (
                    <span
                      className="cert-badge-pill"
                      style={{
                        display: 'inline-block',
                        marginTop: '8px',
                        background: `${item.badgeColor}18`,
                        color: item.badgeColor,
                        borderColor: `${item.badgeColor}44`
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="timeline-org">{item.organization}</h3>
                  <div className="timeline-role">{item.role} // Related: {item.relatedProject}</div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                    {item.responsibilities.map((resp, i) => (
                      <li key={i} style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', display: 'flex', gap: '10px' }}>
                        <span style={{ color: 'var(--accent-warm)' }}>—</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => setSelectedDoc({
                      title: `${item.role} — ${item.organization}`,
                      issuer: item.organization,
                      category: 'INTERNSHIP EVIDENCE',
                      description: `Official completion document for ${item.role} engagement at ${item.organization} (${item.duration}).`,
                      documentPath: item.documentPath
                    })}
                    className="btn-secondary btn-sm"
                    aria-label={`View completion certificate for ${item.role} at ${item.organization}`}
                  >
                    <ExternalLink size={13} />
                    <span>VIEW CERTIFICATE OF COMPLETION</span>
                  </button>
                </div>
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
