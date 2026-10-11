/* ===================================================================
   ANUPRIYA R | ACCESSIBLE DOCUMENT VIEWER MODAL
   Embedded PDF Inspection, Direct Cloud CDN Access & Downloads
   =================================================================== */

import React, { useEffect, useState } from 'react';
import { X, Download, ExternalLink, FileCheck, AlertCircle, Eye } from 'lucide-react';

export default function DocumentViewerModal({ doc, onClose }) {
  const [iframeError, setIframeError] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!doc) return null;

  const targetPath = doc.documentPath || doc.resumePath || '#';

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
        style={{ maxWidth: '860px' }}
      >
        <div className="doc-modal-header">
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              letterSpacing: '0.12em',
              color: 'var(--accent-silver)',
              textTransform: 'uppercase',
              marginBottom: '4px'
            }}>
              {doc.category || 'ACADEMIC EVIDENCE'}
            </div>
            <h3
              id="doc-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem',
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
              marginBottom: '14px'
            }}>
              <span className="verify-status">
                <span className="verify-dot" />
                <span>ISSUED BY: {doc.issuer} {doc.year ? `(${doc.year})` : ''}</span>
              </span>
            </div>
          )}

          {doc.description && (
            <p style={{
              fontSize: '0.94rem',
              lineHeight: '1.65',
              color: 'var(--text-secondary)',
              marginBottom: '20px'
            }}>
              {doc.description}
            </p>
          )}

          {/* Embedded PDF Viewer Box */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            overflow: 'hidden',
            marginBottom: '18px',
            boxShadow: 'var(--shadow-sm)'
          }}>
            {!iframeError && targetPath && targetPath !== '#' ? (
              <iframe
                src={targetPath}
                title={doc.title}
                onError={() => setIframeError(true)}
                style={{
                  width: '100%',
                  height: '460px',
                  border: 'none',
                  background: '#0E121B',
                  display: 'block'
                }}
              />
            ) : (
              <div style={{
                padding: '36px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px'
              }}>
                <FileCheck size={38} style={{ color: 'var(--accent-silver)' }} />
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  color: 'var(--text-primary)'
                }}>
                  Verified Institutional Document
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)'
                }}>
                  Click below to view in high resolution or download the original file.
                </div>
              </div>
            )}
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.76rem',
            color: 'var(--text-muted)'
          }}>
            <AlertCircle size={14} style={{ flexShrink: 0, color: 'var(--accent-steel)' }} />
            <span>
              Verified institutional evidence hosted on secure cloud storage.
            </span>
          </div>
        </div>

        <div className="doc-modal-footer">
          <a
            href={targetPath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary btn-sm"
          >
            <ExternalLink size={14} />
            <span>OPEN IN FULL TAB</span>
          </a>

          <a
            href={targetPath}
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
