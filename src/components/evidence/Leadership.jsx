/* ===================================================================
   ANUPRIYA R | TEAMWORK & LEADERSHIP
   Category 12: Project Coordination & Departmental Leadership
   =================================================================== */

import React from 'react';
import { Users2, CheckCircle2 } from 'lucide-react';
import { leadershipData } from '../../data/evidence';
import GlowingShadow from '../ui/GlowingShadow';

export default function Leadership() {
  return (
    <section id="leadership" className="section-wrapper" aria-label="Teamwork and Leadership">
      <div className="container">
        <div className="section-label">12 // TEAMWORK &amp; LEADERSHIP</div>
        <h2 className="section-title">Collaborative Roles &amp; Coordination</h2>
        <p className="section-subtitle">
          Demonstrated leadership in student engineering sprints, team capstones, and departmental symposium coordination.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {leadershipData.map((lead, i) => (
            <GlowingShadow key={i}>
              <div className="surface-card">
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '10px'
                }}>
                  <Users2 size={22} style={{ color: 'var(--accent-warm)' }} />
                  <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.2rem',
                    color: 'var(--text-primary)'
                  }}>
                    {lead.role}
                  </h3>
                </div>

                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--accent-warm)',
                  marginBottom: '14px'
                }}>
                  {lead.context} • {lead.period}
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {lead.activities.map((act, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      <CheckCircle2 size={14} style={{ color: '#10B981', marginTop: '3px', flexShrink: 0 }} />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlowingShadow>
          ))}
        </div>
      </div>
    </section>
  );
}

