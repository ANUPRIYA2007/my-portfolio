/* ===================================================================
   ANUPRIYA R | CORE EXPERTISE COMPONENT
   =================================================================== */

import React from 'react';
import { Cpu, Layers, Server } from 'lucide-react';
import { coreExpertise } from '../../data/skills';
import GlowingShadow from '../ui/GlowingShadow';

export default function Expertise() {
  const getIcon = (id) => {
    switch (id) {
      case 'java': return <Cpu size={26} style={{ color: 'var(--accent-warm)' }} />;
      case 'fullstack': return <Layers size={26} style={{ color: 'var(--accent-warm)' }} />;
      case 'aicloud': return <Server size={26} style={{ color: 'var(--accent-warm)' }} />;
      default: return <Cpu size={26} />;
    }
  };

  return (
    <section id="expertise" className="section-wrapper" aria-label="Core Technical Expertise">
      <div className="container">
        <div className="section-label">// TECHNICAL PILLARS</div>
        <h2 className="section-title">Core Engineering Disciplines</h2>
        <p className="section-subtitle">
          Focused competencies rooted in robust computer science principles, modern application engineering, and intelligent systems.
        </p>

        <div className="expertise-grid">
          {coreExpertise.map((exp) => (
            <GlowingShadow key={exp.id}>
              <div className="expertise-card">
                <div>{getIcon(exp.id)}</div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)'
                }}>
                  {exp.title}
                </h3>
                <p style={{
                  fontSize: '0.92rem',
                  lineHeight: '1.65',
                  color: 'var(--text-secondary)'
                }}>
                  {exp.description}
                </p>
              </div>
            </GlowingShadow>
          ))}
        </div>
      </div>
    </section>
  );
}

