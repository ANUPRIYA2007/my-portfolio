/* ===================================================================
   ANUPRIYA R | SYSTEM INITIALIZATION PRELOADER
   Cinematic Staged Booting Screen
   =================================================================== */

import React, { useEffect, useState } from 'react';

export default function Preloader({ isLoaded, onFinish }) {
  const [percent, setPercent] = useState(0);
  const [statusMessage, setStatusMessage] = useState('INITIALIZING CORE MODULES...');
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // Honest staged loading progress simulation with early completion on model load
    let current = 0;
    const interval = setInterval(() => {
      // Faster progression if real model has finished loading
      const step = isLoaded ? 12 : Math.floor(Math.random() * 6) + 3;
      current = Math.min(current + step, isLoaded ? 100 : 92);
      setPercent(current);

      if (current < 30) {
        setStatusMessage('INITIALIZING SYSTEM RUNTIME...');
      } else if (current < 65) {
        setStatusMessage('LOADING 3D CHARACTER ENGINE...');
      } else if (current < 90) {
        setStatusMessage('CONFIGURING ACADEMIC DOSSIER...');
      } else {
        setStatusMessage('READY TO LAUNCH');
      }

      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            if (onFinish) onFinish();
          }, 800);
        }, 300);
      }
    }, 60);

    // Hard fallback timeout: Preloader will never trap the user longer than 4.5 seconds
    const timeout = setTimeout(() => {
      setPercent(100);
      setExiting(true);
      setTimeout(() => {
        if (onFinish) onFinish();
      }, 700);
    }, 4500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [isLoaded, onFinish]);

  return (
    <div
      className={`preloader-overlay ${exiting ? 'hidden' : ''}`}
      aria-label="System Initializing"
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div className="preloader-top-meta">
        <span>// SYSTEM BOOT SEQUENCE</span>
        <span>ACADEMIC PORTFOLIO v2.4</span>
      </div>

      <div className="preloader-center-content">
        <div className="preloader-system-tag">INITIALIZING SYSTEM</div>
        <h1 className="preloader-student-name">ANUPRIYA R.</h1>
        <div className="preloader-role-title">AI &amp; FULL-STACK DEVELOPER</div>

        <div className="preloader-bar-wrap">
          <div className="preloader-bar-fill" style={{ width: `${percent}%` }} />
        </div>

        <div className="preloader-status-row">
          <span>{statusMessage}</span>
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{percent}%</span>
        </div>
      </div>

      <div className="preloader-bottom-meta">
        <span>R.M.D ENGINEERING COLLEGE • B.TECH IT • AI &amp; FULL-STACK DEVELOPMENT</span>
      </div>
    </div>
  );
}
