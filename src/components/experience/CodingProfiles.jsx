/* ===================================================================
   ANUPRIYA R | PROFESSIONAL PROFILES & CODING PRACTICE
   Categories 04 & 10: Verified Coding Practice & Problem Solving
   =================================================================== */

import React from 'react';
import { ExternalLink, Code2, Terminal, Award } from 'lucide-react';
import { studentProfile } from '../../data/profile';
import { codingProfilesData } from '../../data/experience';
import GlowingShadow from '../ui/GlowingShadow';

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
            <GlowingShadow key={profile.platform}>
              <a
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
              </a>
            </GlowingShadow>
          ))}
        </div>

        {/* Category 10: Coding and Problem Solving */}
        <div className="section-label">10 // ALGORITHMIC PRACTICE</div>
        <h2 className="section-title">Coding &amp; Problem Solving</h2>
        <p className="section-subtitle">
          Rigorous technical problem-solving focus in Java, relational SQL, and Object-Oriented software fundamentals across verified platforms.
        </p>

        <div className="profiles-grid">
          {codingProfilesData.map((item) => (
            <GlowingShadow key={item.platform}>
              <div className="profile-link-card" style={{ cursor: 'default' }}>
                <div className="profile-link-header">
                  <span className="verify-status">
                    <span className="verify-dot" />
                    <span>ACTIVE TRACK</span>
                  </span>
                  <Code2 size={16} style={{ color: 'var(--accent-steel)' }} />
                </div>

                <div className="profile-name">{item.platform}</div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: 'var(--accent-warm)',
                  marginBottom: '8px'
                }}>
                  {item.handle} // {item.metric}
                </div>

                <p className="profile-status-desc">{item.focus}</p>

                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary btn-sm"
                    style={{ marginTop: '16px', display: 'inline-flex', width: 'fit-content' }}
                  >
                    <ExternalLink size={13} />
                    <span>VIEW PROFILE</span>
                  </a>
                )}
              </div>
            </GlowingShadow>
          ))}
        </div>
      </div>
    </section>
  );
}

