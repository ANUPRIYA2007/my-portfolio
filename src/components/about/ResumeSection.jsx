/* ===================================================================
   ANUPRIYA R | RESUME COMPONENT
   Category 03: Concise Resume Overview & Working Actions
   =================================================================== */

import React from 'react';
import { FileText, Download, ExternalLink, CheckCircle } from 'lucide-react';
import { studentProfile } from '../../data/profile';
import GlowingShadow from '../ui/GlowingShadow';

export default function ResumeSection({ onOpenResume }) {
  return (
    <section id="resume" className="section-wrapper" aria-label="Academic Resume">
      <div className="container">
        <div className="section-label">03 // CURRICULUM VITAE</div>
        <h2 className="section-title">Institutional Resume Summary</h2>
        <p className="section-subtitle">
          Verified academic and professional resume outlining educational standing, technical proficiencies, project milestones, and internship credentials.
        </p>

        <GlowingShadow>
          <div className="surface-card resume-preview-box">
          <div className="resume-highlights">
            <div className="resume-highlight-item">
              <span className="resume-highlight-num">01.</span>
              <div>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>
                  Education &amp; Academic Honors
                </strong>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  B.Tech Information Technology at R.M.D Engineering College (CGPA: 8.19). Recognized as Best Performing Student (RHP).
                </span>
              </div>
            </div>

            <div className="resume-highlight-item">
              <span className="resume-highlight-num">02.</span>
              <div>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>
                  Industry Internships &amp; Practical Exposure
                </strong>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  JAVA Intern at Infosys &amp; ServiceNow Virtual Intern at AICTE / EduSkills Foundation.
                </span>
              </div>
            </div>

            <div className="resume-highlight-item">
              <span className="resume-highlight-num">03.</span>
              <div>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>
                  Full-Stack Architecture &amp; Enterprise Projects
                </strong>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Crop Dairy procurement engine, Cooperative Gig marketplace, API-based assessment system, and Bridge360 humanitarian portal.
                </span>
              </div>
            </div>

            <div className="resume-highlight-item">
              <span className="resume-highlight-num">04.</span>
              <div>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>
                  Certified Competencies
                </strong>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Oracle AI Database SQL Certified Associate, Oracle Cloud AI Foundations, ServiceNow Micro-Certification, and Infosys Springboard awards.
                </span>
              </div>
            </div>
          </div>

          {/* Action Card */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border)',
            borderRadius: '4px',
            padding: '30px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px'
          }}>
            <FileText size={44} style={{ color: 'var(--accent-warm)' }} />
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>Official Resume Document</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Format: PDF • Target: /documents/resume.pdf
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', marginTop: '8px' }}>
              <button
                onClick={onOpenResume}
                className="btn-primary"
                style={{ width: '100%' }}
              >
                <ExternalLink size={15} />
                <span>VIEW RESUME</span>
              </button>

              <a
                href={studentProfile.resumePath}
                download="Anupriya_R_Resume.pdf"
                className="btn-secondary"
                style={{ width: '100%' }}
              >
                <Download size={15} />
                <span>DOWNLOAD PDF</span>
              </a>
            </div>
          </div>
        </div>
      </GlowingShadow>
    </div>
  </section>
  );
}
