/* ===================================================================
   ANUPRIYA R | HERO SECTION WITH VERIFIED STUDENT PORTRAIT
   Category 01: Cover Page
   =================================================================== */

import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, Download, Award, ShieldCheck } from 'lucide-react';
import { gsap } from 'gsap';
import { studentProfile } from '../../data/profile';

export default function Hero({ onOpenResume }) {
  const [activeStage, setActiveStage] = useState(0);
  const portraitRef = useRef(null);
  const stageStackRef = useRef(null);
  const heroRootRef = useRef(null);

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

  // Subtle ambient floating animation on portrait frame
  useEffect(() => {
    if (portraitRef.current) {
      const floatTween = gsap.to(portraitRef.current, {
        y: -10,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
      return () => floatTween.kill();
    }
  }, []);

  // Smooth stage transition animation with GSAP
  useEffect(() => {
    if (stageStackRef.current) {
      gsap.fromTo(
        stageStackRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
      );
    }
  }, [activeStage]);

  // Smoothly cycle through the 5 stages
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % stages.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [stages.length]);

  const currentStage = stages[activeStage];

  return (
    <section ref={heroRootRef} id="home" className="hero-pinned-wrapper" aria-label="Cover Page Hero Section">
      <div className="hero-container">
        {/* Left Column: Synchronized Stage Headline Stack */}
        <div className="hero-content-column">
          <div className="hero-intro-label">
            <span className="hero-status-beacon" />
            <span>01 // COVER PAGE • {currentStage.label}</span>
          </div>

          <div className="hero-stage-stack">
            <div ref={stageStackRef} className="hero-stage-item">
              <div className="hero-headline-sub">{currentStage.subHeadline}</div>
              <h1 className="hero-headline-main">{currentStage.mainHeadline}</h1>
              <p className="hero-headline-desc">{currentStage.description}</p>
            </div>
          </div>

          {/* Interactive Stage Indicators */}
          <div className="hero-stage-pills">
            {stages.map((stage, idx) => (
              <button
                key={stage.id}
                onClick={() => setActiveStage(idx)}
                className={`stage-pill-dot ${activeStage === idx ? 'active' : ''}`}
                aria-label={`Switch to stage ${idx + 1}: ${stage.label}`}
                title={stage.label}
              />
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

        {/* Right Column: Verified Student Portrait Photo */}
        <div className="hero-portrait-container">
          <div ref={portraitRef} className="hero-portrait-frame">
            <div className="frame-corner frame-corner-tl" />
            <div className="frame-corner frame-corner-tr" />
            <div className="frame-corner frame-corner-bl" />
            <div className="frame-corner frame-corner-br" />

            <img
              src="/images/profile/anu-photo.jpeg"
              alt="Anupriya R. — Student Evidence Portfolio"
              className="hero-portrait-img"
            />

            <div className="hero-portrait-vignette" />

            {/* Top Status Badge */}
            <div className="hero-portrait-badge-top">
              <span className="hero-status-beacon" />
              <span>{studentProfile.status}</span>
            </div>

            {/* Bottom Institutional Badge */}
            <div className="hero-portrait-badge-bottom">
              <div>
                <div className="badge-bottom-name">{studentProfile.name}</div>
                <div className="badge-bottom-sub">CGPA: {studentProfile.cgpa} • B.Tech IT</div>
              </div>
              <ShieldCheck size={18} style={{ color: 'var(--accent-warm)' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
