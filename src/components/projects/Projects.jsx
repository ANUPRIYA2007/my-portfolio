/* ===================================================================
   ANUPRIYA R | PROJECTS SECTION
   Category 06: Mandatory Projects Showcase
   =================================================================== */

import React, { useState } from 'react';
import { ExternalLink, Layers, Terminal, Database, Server } from 'lucide-react';
import { projectsData } from '../../data/projects';
import ProjectDetailModal from './ProjectDetailModal';
import GlowingShadow from '../ui/GlowingShadow';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const getProjectIcon = (code) => {
    switch (code) {
      case 'PROJECT A': return <Database size={28} style={{ color: 'var(--accent-warm)' }} />;
      case 'PROJECT B': return <Server size={28} style={{ color: 'var(--accent-warm)' }} />;
      case 'PROJECT C': return <Terminal size={28} style={{ color: 'var(--accent-warm)' }} />;
      case 'PROJECT D': return <Layers size={28} style={{ color: 'var(--accent-warm)' }} />;
      case 'PROJECT E': return <Server size={28} style={{ color: 'var(--accent-warm)' }} />;
      default: return <Layers size={28} />;
    }
  };

  return (
    <section id="projects" className="section-wrapper" aria-label="Featured Projects">
      <div className="container">
        <div className="section-label">06 // ENGINEERING PROJECTS</div>
        <h2 className="section-title">Verified Project Evidence</h2>
        <p className="section-subtitle">
          Real-world applications engineered with structured problem statements, modular architecture, role-based workflows, and verified technical documentation.
        </p>

        <div className="projects-showcase-list">
          {projectsData.map((project) => (
            <div key={project.id} className="project-item-block">
              {/* Left: Project Screenshot Preview Frame */}
              <GlowingShadow>
                <div
                  className="project-preview-frame"
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter') setSelectedProject(project); }}
                  title={`Click to view ${project.title} details`}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="project-frame-bar">
                  <span className="frame-dot" />
                  <span className="frame-dot" />
                  <span className="frame-dot" />
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    color: 'var(--text-muted)',
                    marginLeft: '8px'
                  }}>
                    {project.code.toLowerCase()}.evidence.spec
                  </span>
                  <span style={{
                    marginLeft: 'auto',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.65rem',
                    color: 'var(--accent-steel)',
                    letterSpacing: '0.06em'
                  }}>
                    EVIDENCE PREVIEW
                  </span>
                </div>

                <div className="project-frame-screen">
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="project-screenshot-img"
                        loading="lazy"
                      />
                      <div className="project-img-overlay">
                        <div className="project-img-caption">
                          <span className="project-img-code">{project.code}</span>
                          <span className="project-img-name">{project.title}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div style={{ marginBottom: '14px' }}>
                        {getProjectIcon(project.code)}
                      </div>
                      <div style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.2rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        marginBottom: '6px'
                      }}>
                        {project.title}
                      </div>
                      <div style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.74rem',
                        color: 'var(--text-muted)',
                        maxWidth: '320px'
                      }}>
                        {project.tagline}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </GlowingShadow>

              {/* Right: Project Details & Controls */}
              <div>
                <div className="project-code-tag">{project.code} // {project.role}</div>
                <h3 className="project-name-heading">{project.title}</h3>
                <p className="project-summary-text">{project.problemStatement}</p>

                <div className="project-tech-pills">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="badge-tag">{tech}</span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="btn-primary btn-sm"
                  >
                    <span>VIEW DETAILS &amp; EVIDENCE</span>
                    <ExternalLink size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
