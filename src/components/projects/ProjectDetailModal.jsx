/* ===================================================================
   ANUPRIYA R | PROJECT DETAIL & EVIDENCE MODAL
   =================================================================== */

import React, { useEffect } from 'react';
import { X, ExternalLink, Download, Layers, CheckCircle2, Clock } from 'lucide-react';

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="doc-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="doc-modal-window"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '820px' }}
      >
        <div className="doc-modal-header">
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              letterSpacing: '0.12em',
              color: 'var(--accent-warm)',
              marginBottom: '4px'
            }}>
              {project.code} • ACADEMIC EVIDENCE
            </div>
            <h3
              id="project-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.4rem',
                color: 'var(--text-primary)'
              }}
            >
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="btn-secondary"
            style={{ padding: '6px', borderRadius: '50%' }}
            aria-label="Close project modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="doc-modal-body">
          {project.image && (
            <div style={{
              marginBottom: '24px',
              borderRadius: '6px',
              overflow: 'hidden',
              border: '1px solid var(--border)',
              background: 'var(--bg-secondary)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 14px',
                background: 'var(--bg-elevated)',
                borderBottom: '1px solid var(--border)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)'
              }}>
                <span>LIVE SYSTEM SCREENSHOT // {project.code}</span>
                <a
                  href={project.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: 'var(--accent-steel)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    textDecoration: 'none'
                  }}
                >
                  <span>OPEN FULL IMAGE</span>
                  <ExternalLink size={12} />
                </a>
              </div>
              <a
                href={project.image}
                target="_blank"
                rel="noopener noreferrer"
                title="Click to view full image in a new tab"
              >
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  style={{
                    width: '100%',
                    maxHeight: '360px',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    display: 'block',
                    cursor: 'zoom-in'
                  }}
                />
              </a>
            </div>
          )}

          <div style={{ marginBottom: '22px' }}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              letterSpacing: '0.1em',
              color: 'var(--text-muted)',
              marginBottom: '6px'
            }}>
              ROLE &amp; CONTRIBUTION
            </div>
            <div style={{
              fontSize: '1.02rem',
              fontWeight: 600,
              color: 'var(--text-primary)'
            }}>
              {project.role}
            </div>
          </div>

          {/* Problem Statement */}
          <div style={{ marginBottom: '20px' }}>
            <h4 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              color: 'var(--text-primary)',
              marginBottom: '6px'
            }}>
              Problem Statement
            </h4>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
              {project.problemStatement}
            </p>
          </div>

          {/* Engineering Solution */}
          <div style={{ marginBottom: '24px' }}>
            <h4 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1rem',
              color: 'var(--text-primary)',
              marginBottom: '6px'
            }}>
              Architectural Solution
            </h4>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.7' }}>
              {project.solution}
            </p>
          </div>

          {/* Implemented Features */}
          {project.implementedFeatures && (
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                color: 'var(--text-primary)',
                marginBottom: '10px'
              }}>
                Verified Implemented Features
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {project.implementedFeatures.map((feat, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={15} style={{ color: '#10B981', flexShrink: 0 }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Planned Features */}
          {project.plannedFeatures && (
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                color: 'var(--text-muted)',
                marginBottom: '10px'
              }}>
                Planned Roadmap Additions
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {project.plannedFeatures.map((feat, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    <Clock size={15} style={{ color: '#F59E0B', flexShrink: 0 }} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              letterSpacing: '0.1em',
              color: 'var(--text-muted)',
              marginBottom: '10px'
            }}>
              TECHNOLOGIES UTILIZED
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.technologies.map((t) => (
                <span key={t} className="badge-tag">{t}</span>
              ))}
            </div>
          </div>

          {/* Evidence Meta */}
          <div style={{
            padding: '16px 20px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '4px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                textTransform: 'uppercase'
              }}>
                DOCUMENTARY EVIDENCE
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginTop: '2px' }}>
                {project.evidenceType}
              </div>
            </div>

            <a
              href={project.documentPath || '#'}
              download
              className="btn-primary btn-sm"
            >
              <Download size={14} />
              <span>DOWNLOAD EVIDENCE</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
