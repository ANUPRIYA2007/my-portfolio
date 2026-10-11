/* ===================================================================
   ANUPRIYA R | CINEMATIC FOOTER
   =================================================================== */

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { studentProfile } from '../../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <h2 className="footer-huge-name">ANUPRIYA R.</h2>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
              letterSpacing: '0.14em',
              color: 'var(--text-muted)',
              marginTop: '8px'
            }}>
              AI &amp; FULL-STACK DEVELOPER • BUILDING • LEARNING • SOLVING
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="btn-secondary btn-sm"
            style={{ borderRadius: '50%', width: '44px', height: '44px', padding: 0 }}
            title="Return to top"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>

        <div className="footer-bottom">
          <div>
            <span>{studentProfile.degree} • {studentProfile.college}</span>
          </div>
          <div>
            <span style={{ color: 'var(--accent-warm)' }}>● {studentProfile.status}</span>
          </div>
          <div>
            <span>© 2026 ANUPRIYA R. ALL RIGHTS RESERVED.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
