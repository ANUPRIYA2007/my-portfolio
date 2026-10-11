/* ===================================================================
   ANUPRIYA R | STUDENT PROFILE COMPONENT
   Category 02: Verified Institutional Profile & Academic Record
   =================================================================== */

import React from 'react';
import { User, Award, BookOpen, GraduationCap, MapPin, Mail } from 'lucide-react';
import { studentProfile } from '../../data/profile';
import GlowingShadow from '../ui/GlowingShadow';

export default function StudentProfile() {
  return (
    <section id="about" className="section-wrapper" aria-label="Student Profile">
      <div className="container">
        <div className="section-label">02 // SYSTEM PROFILE</div>
        <h2 className="section-title">Hello, I'm Anupriya R.</h2>
        <div style={{ marginBottom: '32px' }}>
          <span className="verify-status" style={{ color: 'var(--accent-warm)' }}>
            <span className="verify-dot" />
            <span>{studentProfile.status}</span>
          </span>
        </div>

        <div className="profile-grid">
          {/* Left: Narrative and Academic Interests */}
          <div className="profile-narrative-card">
            <div style={{
              display: 'flex',
              gap: '24px',
              alignItems: 'center',
              padding: '20px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '4px'
            }}>
              <img
                src="/images/profile/anu-photo.jpeg"
                alt="Anupriya R. Portrait"
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '4px',
                  objectFit: 'cover',
                  border: '1px solid var(--border)',
                  filter: 'grayscale(15%) contrast(105%)'
                }}
              />
              <div>
                <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)', marginBottom: '4px' }}>
                  {studentProfile.name}
                </h3>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent-warm)', marginBottom: '4px' }}>
                  {studentProfile.role}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {studentProfile.college}
                </div>
              </div>
            </div>

            <p className="profile-intro-text">
              {studentProfile.introduction}
            </p>

            <GlowingShadow style={{ marginTop: '10px' }}>
              <div className="surface-card">
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  letterSpacing: '0.12em',
                  color: 'var(--accent-warm)',
                  textTransform: 'uppercase',
                  marginBottom: '14px'
                }}>
                  ACADEMIC INTERESTS &amp; INQUIRY
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {studentProfile.academicInterests.map((interest, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                      <span style={{ color: 'var(--accent-warm)', fontSize: '0.8rem' }}>0{i+1}.</span>
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlowingShadow>
          </div>

          {/* Right: Academic Records & Verified Telemetry */}
          <div>
            <div className="profile-metrics-grid" style={{ marginBottom: '24px' }}>
              <GlowingShadow>
                <div className="metric-card">
                  <div className="metric-label">CURRENT CGPA</div>
                  <div className="metric-value">{studentProfile.cgpa}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    Verified Institutional Transcript
                  </div>
                </div>
              </GlowingShadow>

              <GlowingShadow>
                <div className="metric-card">
                  <div className="metric-label">SCHOOL STANDING</div>
                  <div className="metric-value">{studentProfile.schoolPercentage}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    Higher Secondary Aggregate
                  </div>
                </div>
              </GlowingShadow>
            </div>

            <GlowingShadow>
              <div className="surface-card">
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  letterSpacing: '0.12em',
                  color: 'var(--accent-warm)',
                  textTransform: 'uppercase',
                  marginBottom: '16px'
                }}>
                  ACADEMIC DOSSIER SPECIFICATIONS
                </div>

                <div className="academic-details-list">
                  <div className="detail-row">
                    <span className="detail-row-label">INSTITUTION</span>
                    <span className="detail-row-val">{studentProfile.college}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-row-label">DEGREE</span>
                    <span className="detail-row-val">{studentProfile.degree}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-row-label">TENURE</span>
                    <span className="detail-row-val">{studentProfile.studyPeriod}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-row-label">SPECIALIZATION</span>
                    <span className="detail-row-val">{studentProfile.specialization}</span>
                  </div>
                  <div className="detail-row" style={{ borderBottom: 'none' }}>
                    <span className="detail-row-label">LOCATION</span>
                    <span className="detail-row-val">{studentProfile.location}</span>
                  </div>
                </div>
              </div>
            </GlowingShadow>
          </div>
        </div>
      </div>
    </section>
  );
}

