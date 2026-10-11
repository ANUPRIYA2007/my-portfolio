/* ===================================================================
   ANUPRIYA R | ACCESSIBLE DOCUMENT VIEWER MODAL
   Document Preview, Download, and Graceful Verification Fallback
   =================================================================== */

import React, { useEffect } from 'react';
import { X, Download, ExternalLink, FileCheck, AlertCircle } from 'lucide-react';

export default function DocumentViewerModal({ doc, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!doc) return null;

  return (
    <div
      className="doc-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-modal-title"
    >
      <div
        className="doc-modal-window"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="doc-modal-header">
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              letterSpacing: '0.12em',
              color: 'var(--accent-warm)',
              textTransform: 'uppercase',
              marginBottom: '4px'
            }}>
              {doc.category || 'ACADEMIC EVIDENCE'}
            </div>
            <h3
              id="doc-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                color: 'var(--text-primary)'
              }}
            >
              {doc.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="btn-secondary"
            style={{ padding: '6px', borderRadius: '50%' }}
            aria-label="Close document modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="doc-modal-body">
          {doc.issuer && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '16px'
            }}>
              <span className="verify-status">
                <span className="verify-dot" />
                <span>ISSUED BY: {doc.issuer} {doc.year ? `(${doc.year})` : ''}</span>
              </span>
            </div>
          )}

          {doc.description && (
            <p style={{
              fontSize: '0.96rem',
              lineHeight: '1.7',
              color: 'var(--text-secondary)',
              marginBottom: '24px'
            }}>
              {doc.description}
            </p>
          )}

          {/* Document Preview Box */}
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '4px',
            padding: '28px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px'
          }}>
            <FileCheck size={40} style={{ color: 'var(--accent-warm)' }} />
            <div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                color: 'var(--text-primary)'
              }}>
                Official Verification Document
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
                marginTop: '4px'
              }}>
                Target Path: {doc.documentPath || doc.resumePath || 'public/documents/'}
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.78rem',
              color: 'var(--text-muted)',
              maxWidth: '460px',
              margin: '0 auto'
            }}>
              <AlertCircle size={14} style={{ flexShrink: 0 }} />
              <span>
                Document is preserved in the student's institutional dossier. Click below to inspect or download.
              </span>
            </div>
          </div>
        </div>

        <div className="doc-modal-footer">
          <a
            href={doc.documentPath || doc.resumePath || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary btn-sm"
          >
            <ExternalLink size={14} />
            <span>OPEN IN TAB</span>
          </a>

          <a
            href={doc.documentPath || doc.resumePath || '#'}
            download
            className="btn-primary btn-sm"
          >
            <Download size={14} />
            <span>DOWNLOAD EVIDENCE</span>
          </a>
        </div>
      </div>
    </div>
  );
}
