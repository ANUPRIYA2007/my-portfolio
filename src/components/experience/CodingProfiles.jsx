/* ===================================================================
   ANUPRIYA R | PROFESSIONAL PROFILES & CODING PRACTICE
   Categories 04 & 10: Verified Coding Practice & Problem Solving
   =================================================================== */

import React from 'react';
import { ExternalLink, Code2, Terminal, CheckCircle2, AlertCircle } from 'lucide-react';
import { studentProfile } from '../../data/profile';
import { codingProfilesData } from '../../data/experience';

export default function CodingProfiles() {
  return (
    <section id="profiles" className="section-wrapper" aria-label="Professional and Coding Profiles">
      <div className="container">
        {/* Category 04: Professional Profiles */}
        <div className="section-label">04 // PROFESSIONAL DIRECTORIES</div>
        <h2 className="section-title">Verified Profiles &amp; Handles</h2>
        <p className="section-subtitle">
          Direct verified links to professional networks, programming platforms, and open-source contributions.
        </p>

        <div className="profiles-grid" style={{ marginBottom: '60px' }}>
          {studentProfile.profiles.map((profile) => (
            <a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-link-card"
              title={`Visit ${profile.platform}`}
            >
              <div className="profile-link-header">
                <span className="verify-status">
                  <span className={`verify-dot ${profile.verified ? '' : 'pending'}`} />
                  <span>{profile.verified ? 'VERIFIED' : 'PENDING'}</span>
                </span>
                <ExternalLink size={16} style={{ color: 'var(--text-muted)' }} />
              </div>

              <div className="profile-name">{profile.platform}</div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                color: 'var(--accent-warm)',
                marginBottom: '8px'
              }}>
                {profile.handle}
              </div>

              <p className="profile-status-desc">{profile.description}</p>

              {profile.note && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  marginTop: '10px'
                }}>
                  <AlertCircle size={12} />
                  <span>{profile.note}</span>
                </div>
              )}
            </a>
          ))}
        </div>

        {/* Category 10: Coding and Problem Solving */}
        <div className="section-label">10 // ALGORITHMIC PRACTICE</div>
        <h2 className="section-title">Coding &amp; Problem Solving</h2>
        <p className="section-subtitle">
          Rigorous technical problem-solving focus in Java, relational SQL, and Object-Oriented software fundamentals.
        </p>

        <div className="surface-card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px' }}>
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontFamily: 'var(--font-display)',
              fontSize: '1.15rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              marginBottom: '10px'
            }}>
              <Code2 size={20} style={{ color: 'var(--accent-warm)' }} />
              <span>HackerRank Competencies</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
              {codingProfilesData.hackerRank.highlights}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {codingProfilesData.hackerRank.badges.map((b, i) => (
                <span key={i} className="badge-tag">{b}</span>
              ))}
            </div>
          </div>

          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontFamily: 'var(--font-display)',
              fontSize: '1.15rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              marginBottom: '10px'
            }}>
              <Terminal size={20} style={{ color: 'var(--accent-warm)' }} />
              <span>Java &amp; DSA Highlights</span>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {codingProfilesData.javaDsaHighlights.map((hl, i) => (
                <li key={i} style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', display: 'flex', gap: '8px' }}>
                  <span style={{ color: 'var(--accent-warm)' }}>—</span>
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
