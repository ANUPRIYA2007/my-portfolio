/* ===================================================================
   ANUPRIYA R | ROOT APPLICATION COMPONENT
   Complete College-Compliant Student Evidence Portfolio
   =================================================================== */

import React, { useState, useEffect } from 'react';

// Styles
import './styles/globals.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/responsive.css';

// GSAP Animation Engine
import { initGsapAnimations } from './animations/gsapInit';

// Layout & Preloader
import Preloader from './components/preloader/Preloader';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import DocumentViewerModal from './components/layout/DocumentViewerModal';
import GridBackground from './components/ui/grid-background';

// Categories 01 - 16
import Hero from './components/hero/Hero';
import StudentProfile from './components/about/StudentProfile';
import ResumeSection from './components/about/ResumeSection';
import CodingProfiles from './components/experience/CodingProfiles';
import Expertise from './components/expertise/Expertise';
import Skills from './components/expertise/Skills';
import Roadmap from './components/expertise/Roadmap';
import Projects from './components/projects/Projects';
import CertificateGallery from './components/certifications/CertificateGallery';
import Internship from './components/experience/Internship';
import IndustrialTraining from './components/experience/IndustrialTraining';
import Hackathons from './components/evidence/Hackathons';
import AptitudeScores from './components/evidence/AptitudeScores';
import Leadership from './components/evidence/Leadership';
import Workshops from './components/evidence/Workshops';
import Research from './components/evidence/Research';
import Awards from './components/evidence/Awards';
import OtherEvidence from './components/evidence/OtherEvidence';
import Contact from './components/contact/Contact';

import { studentProfile } from './data/profile';

export default function App() {
  const [modelReady, setModelReady] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleOpenResume = () => {
    setResumeModalOpen(true);
  };

  // Initialize GSAP scroll animations when preloader completes
  useEffect(() => {
    if (preloaderDone) {
      const timer = setTimeout(() => {
        initGsapAnimations();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [preloaderDone]);

  return (
    <div className="portfolio-app-root" style={{ position: 'relative' }}>
      {/* 0. Ambient Grid Background with Radial Glow */}
      <GridBackground />

      {/* Global Scroll Progress Indicator */}
      <div className="global-scroll-progress" aria-hidden="true" />

      {/* 1. Cinematic System Boot Preloader */}
      {!preloaderDone && (
        <Preloader
          isLoaded={modelReady}
          onFinish={() => setPreloaderDone(true)}
        />
      )}

      {/* 2. Top Navigation */}
      <Navbar onOpenResume={handleOpenResume} />

      <main>
        {/* 01. Cover Page / Hero with Verified Student Portrait */}
        <Hero onOpenResume={handleOpenResume} />

        {/* 02. Student Profile */}
        <StudentProfile />

        {/* 03. Resume */}
        <ResumeSection onOpenResume={handleOpenResume} />

        {/* 04 & 10. Professional Profiles & Coding Competencies */}
        <CodingProfiles />

        {/* Core Expertise Pillars */}
        <Expertise />

        {/* Technical Skills Matrix */}
        <Skills />

        {/* Continuous Engineering Roadmap */}
        <Roadmap />

        {/* 06. Projects (Projects A through E) */}
        <Projects />

        {/* 05. Certifications and Online Learning */}
        <CertificateGallery />

        {/* 07. Industry Internships */}
        <Internship />

        {/* 08. Industrial Training */}
        <IndustrialTraining />

        {/* 09. Hackathons and Competitions */}
        <Hackathons />

        {/* 11. Aptitude Scores */}
        <AptitudeScores />

        {/* 12. Teamwork and Leadership */}
        <Leadership />

        {/* 13. Workshops, Seminars and Conferences */}
        <Workshops />

        {/* 14. Research and Publications */}
        <Research />

        {/* 15. Awards and Achievements */}
        <Awards />

        {/* 16. Other Evidence */}
        <OtherEvidence />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Document Modal */}
      {resumeModalOpen && (
        <DocumentViewerModal
          doc={{
            title: `Official Academic Resume — ${studentProfile.name}`,
            issuer: `${studentProfile.college} • ${studentProfile.degree}`,
            category: 'CURRICULUM VITAE',
            description: 'Approved institutional resume document detailing educational metrics, technical skills, projects, and verified credentials.',
            documentPath: studentProfile.resumePath
          }}
          onClose={() => setResumeModalOpen(false)}
        />
      )}
    </div>
  );
}
