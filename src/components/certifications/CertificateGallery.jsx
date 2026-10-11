/* ===================================================================
   ANUPRIYA R | CERTIFICATIONS GALLERY
   Category 05: Exact Verified Institutional Credentials
   =================================================================== */

import React, { useState } from 'react';
import { Award, ExternalLink, Download, CheckCircle2 } from 'lucide-react';
import { certificationsData } from '../../data/certifications';
import DocumentViewerModal from '../layout/DocumentViewerModal';

export default function CertificateGallery() {
  const [selectedDoc, setSelectedDoc] = useState(null);

  return (
    <section id="certifications" className="section-wrapper" aria-label="Certifications Gallery">
      <div className="container">
        <div className="section-label">05 // CREDENTIALS &amp; ONLINE LEARNING</div>
        <h2 className="section-title">Verified Certifications</h2>
        <p className="section-subtitle">
          Official industry certifications issued by Oracle, ServiceNow, and Infosys Springboard validating database, AI, and enterprise workflow competencies.
        </p>

        <div className="certs-grid">
          {certificationsData.map((cert) => (
            <div key={cert.id} className="cert-card">
              <div className="cert-issuer">{cert.issuer} • {cert.year}</div>
              <h3 className="cert-title">{cert.title}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '14px' }}>
                {cert.description}
              </p>

              <div className="cert-footer">
                <span className="verify-status">
                  <span className="verify-dot" />
                  <span>VERIFIED RECORD</span>
                </span>

                <button
                  onClick={() => setSelectedDoc(cert)}
                  className="btn-secondary btn-sm"
                  style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                >
                  <ExternalLink size={13} />
                  <span>VIEW CERTIFICATE</span>
                </button>
              </div>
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
