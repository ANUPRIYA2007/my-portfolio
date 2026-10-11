/* ===================================================================
   ANUPRIYA R | TECHNICAL SKILLS SECTION
   Strictly Prescribed Technologies from Project Brief
   =================================================================== */

import React from 'react';
import { technicalSkills } from '../../data/skills';
import GlowingShadow from '../ui/GlowingShadow';

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper" aria-label="Technical Skills Matrix">
      <div className="container">
        <div className="section-label">// TECHNICAL STACK</div>
        <h2 className="section-title">Verified Technologies &amp; Tooling</h2>
        <p className="section-subtitle">
          Curated technical stack practiced through academic coursework, lab assessments, competitive hackathons, and industry internships.
        </p>

        <div className="skills-matrix-grid">
          {technicalSkills.map((cat) => (
            <GlowingShadow key={cat.category}>
              <div className="skill-category-block">
                <div className="skill-cat-title">{cat.category}</div>
                <div className="skill-pill-list">
                  {cat.skills.map((skill) => (
                    <div key={skill} className="skill-pill-item">
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </GlowingShadow>
          ))}
        </div>
      </div>
    </section>
  );
}

