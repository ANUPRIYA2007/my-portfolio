/* ===================================================================
   ANUPRIYA R | CONTACT SECTION
   Verified Institutional Contact Information with mailto:
   =================================================================== */

import React from 'react';
import { Mail, MapPin, GraduationCap, ExternalLink, Send } from 'lucide-react';
import { studentProfile } from '../../data/profile';
import GlowingShadow from '../ui/GlowingShadow';

export default function Contact() {
  return (
    <section id="contact" className="section-wrapper" aria-label="Contact Section">
      <div className="container">
        <div className="section-label">// DIRECT INQUIRIES</div>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          Open to software engineering roles, academic research collaborations, technical internships, and professional dialogue.
        </p>

        <div className="contact-grid-wrap">
          {/* Left: Contact Dossier */}
          <div className="contact-info-list">
            <div className="contact-item-row">
              <Mail size={22} style={{ color: 'var(--accent-warm)', flexShrink: 0 }} />
              <div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.1em',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase'
                }}>
                  ELECTRONIC MAIL
                </div>
                <a
                  href={`mailto:${studentProfile.email}`}
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)'
                  }}
                >
                  {studentProfile.email}
                </a>
              </div>
            </div>

            <div className="contact-item-row">
              <MapPin size={22} style={{ color: 'var(--accent-warm)', flexShrink: 0 }} />
              <div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.1em',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase'
                }}>
                  LOCATION
                </div>
                <div style={{
                  fontSize: '1.02rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)'
                }}>
                  {studentProfile.location}
                </div>
              </div>
            </div>

            <div className="contact-item-row">
              <GraduationCap size={22} style={{ color: 'var(--accent-warm)', flexShrink: 0 }} />
              <div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.1em',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase'
                }}>
                  ACADEMIC AFFILIATION
                </div>
                <div style={{
                  fontSize: '0.96rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)'
                }}>
                  {studentProfile.degree} • {studentProfile.college}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Functional Direct Mail Card */}
          <GlowingShadow>
            <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.3rem',
                color: 'var(--text-primary)',
                marginBottom: '10px'
              }}>
                Initiate Professional Communication
              </h3>
              <p style={{
                fontSize: '0.92rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.7',
                marginBottom: '24px'
              }}>
                For recruiters, institutional evaluators, and project coordinators: click below to launch your default email client with a pre-configured inquiry addressed to Anupriya R.
              </p>

              <a
                href={`mailto:${studentProfile.email}?subject=Inquiry%20regarding%20Anupriya%20R.%20Portfolio`}
                className="btn-primary"
                style={{ alignSelf: 'flex-start' }}
              >
                <Send size={15} />
                <span>SEND EMAIL INQUIRY</span>
              </a>
            </div>
          </GlowingShadow>
        </div>
      </div>
    </section>
  );
}

