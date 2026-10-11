/* ===================================================================
   ANUPRIYA R | ENGINEERING ROADMAP SECTION
   =================================================================== */

import React from 'react';
import { engineeringRoadmap } from '../../data/skills';
import GlowingShadow from '../ui/GlowingShadow';

export default function Roadmap() {
  return (
    <section id="roadmap" className="section-wrapper" aria-label="Engineering Roadmap">
      <div className="container">
        <div className="section-label">// CONTINUOUS LEARNING</div>
        <h2 className="section-title">Engineering Roadmap</h2>
        <p className="section-subtitle">
          Structured ongoing technical development trajectories focused on deepening computer science foundations and emerging AI systems.
        </p>

        <div className="roadmap-grid">
          {engineeringRoadmap.map((item) => (
            <GlowingShadow key={item.step}>
              <div className="roadmap-card">
                <div className="roadmap-step">{item.step} // ROADMAP STAGE</div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  marginBottom: '10px'
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontSize: '0.9rem',
                  lineHeight: '1.65',
                  color: 'var(--text-secondary)'
                }}>
                  {item.description}
                </p>
              </div>
            </GlowingShadow>
          ))}
        </div>
      </div>
    </section>
  );
}

