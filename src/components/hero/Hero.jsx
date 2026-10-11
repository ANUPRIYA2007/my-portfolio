/* ===================================================================
   ANUPRIYA R | HERO SECTION WITH 360° 3D SCRUB
   Category 01: Cover Page
   =================================================================== */

import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Download, FileText } from 'lucide-react';
import Scene from '../../three/Scene';
import { setupHeroScrollAnimation } from '../../animations/heroScroll';
import { studentProfile } from '../../data/profile';

export default function Hero({ onOpenResume, onModelStatusChange }) {
  const triggerRef = useRef(null);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [isFallbackModel, setIsFallbackModel] = useState(false);

  useEffect(() => {
    let scrollTriggerInstance = null;

    if (triggerRef.current) {
      scrollTriggerInstance = setupHeroScrollAnimation(
        triggerRef.current,
        ({ rotationAngle, stageIndex }) => {
          setRotationAngle(rotationAngle);
          setActiveStage(stageIndex);
        }
      );
    }

    return () => {
      if (scrollTriggerInstance) scrollTriggerInstance.kill();
    };
  }, []);

  const stages = [
    {
      id: 0,
      label: "INTRODUCTION",
      subHeadline: "HI, I'M ANUPRIYA",
      mainHeadline: "ANUPRIYA R.",
      description: "B.Tech Information Technology student at R.M.D Engineering College specializing in Artificial Intelligence, full-stack systems, and resilient web solutions."
    },
    {
      id: 1,
      label: "PROFESSIONAL IDENTITY",
      subHeadline: "SPECIALIZATION & CRAFT",
      mainHeadline: "AI & FULL-STACK DEVELOPER",
      description: "Engineering modern, accessible applications with clean architecture, object-oriented Java backends, and cloud microservices."
    },
    {
      id: 2,
      label: "PRACTICAL DEVELOPMENT",
      subHeadline: "PROBLEM SOLVING",
      mainHeadline: "BUILDING PRACTICAL SOLUTIONS",
      description: "Transforming real-world challenges—from agricultural procurement platforms to cooperative gig networks—into elegant software systems."
    },
    {
      id: 3,
      label: "INTELLIGENT SYSTEMS",
      subHeadline: "DATA & CLOUD FOUNDATIONS",
      mainHeadline: "AI-POWERED APPLICATIONS",
      description: "Investigating conversational intelligence, prompt engineering, and voice-assisted edge telemetry for the next generation of smart web applications."
    },
    {
      id: 4,
      label: "SOFTWARE ENGINEERING",
      subHeadline: "CLEAN ARCHITECTURE",
      mainHeadline: "SCALABLE SOFTWARE SYSTEMS",
      description: "Committed to rigorous engineering discipline, database optimization, modular system design, and verified academic evidence."
    }
  ];

  return (
    <section
      id="home"
      ref={triggerRef}
      className="hero-pinned-wrapper"
      aria-label="Cover Page Hero Section"
    >
      <div className="hero-container">
        {/* Left Column: Synchronized Stage Headline Stack */}
        <div className="hero-content-column">
          <div className="hero-intro-label">
            <span className="hero-status-beacon" />
            <span>01 // COVER PAGE • {stages[activeStage].label}</span>
          </div>

          <div className="hero-stage-stack">
            {stages.map((stage, idx) => (
              <div
                key={stage.id}
                className={`hero-stage-item ${activeStage === idx ? 'active' : ''}`}
                aria-hidden={activeStage !== idx}
              >
                <div className="hero-headline-sub">{stage.subHeadline}</div>
                <h1 className="hero-headline-main">{stage.mainHeadline}</h1>
                <p className="hero-headline-desc">{stage.description}</p>
              </div>
            ))}
          </div>

          <div className="hero-cta-group">
            <a href="#projects" className="btn-primary">
              <span>VIEW MY WORK</span>
              <ArrowRight size={16} />
            </a>

            <button onClick={onOpenResume} className="btn-secondary">
              <Download size={16} />
              <span>DOWNLOAD CV</span>
            </button>
          </div>
        </div>

        {/* Right Column: Three.js 3D Character Viewport */}
        <Scene
          rotationY={rotationAngle}
          onModelLoaded={(isFallback) => {
            setIsFallbackModel(isFallback);
            if (onModelStatusChange) onModelStatusChange(isFallback);
          }}
        />
      </div>

      {/* Bottom Information & Scroll Track Indicator */}
      <div className="hero-footer-bar">
        <div className="hero-academic-meta">
          <span>{studentProfile.college} • CGPA: {studentProfile.cgpa}</span>
        </div>

        <div className="hero-scroll-indicator">
          <span>SCROLL TO SCRUB TIMELINE</span>
          <div className="scroll-track-line">
            <div className="scroll-track-dot" />
          </div>
        </div>
      </div>
    </section>
  );
}
