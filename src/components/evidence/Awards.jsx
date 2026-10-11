/* ===================================================================
   ANUPRIYA R | AWARDS & INSTITUTIONAL ACHIEVEMENTS
   Category 15: Honors & Recognitions
   Curved Corner Gradient Accent Cards + GlowingShadow Wrapper
   =================================================================== */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  Medal,
  Award,
  Users,
  Code,
  FileSearch,
  ExternalLink,
  AlertCircle
} from 'lucide-react';
import { awardsData } from '../../data/evidence';
import DocumentViewerModal from '../layout/DocumentViewerModal';
import GlowingShadow from '../ui/GlowingShadow';

// Table Tennis icon SVG component matching reference image
function TableTennisIcon({ size = 24, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="15.5" cy="8.5" r="5.5" />
      <path d="M12.5 13.5L9 17" />
      <path d="M7 19l-3 3" />
      <circle cx="6.5" cy="7.5" r="4.5" />
    </svg>
  );
}

// Yoga icon SVG component matching reference image
function YogaIcon({ size = 24, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="5" r="2.5" />
      <path d="M12 7.5v6" />
      <path d="M8 11.5l4 2 4-2" />
      <path d="M5 19l4.5-3 2.5 2 2.5-2 4.5 3" />
    </svg>
  );
}

export default function Awards() {
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [noticeMessage, setNoticeMessage] = useState(null);

  const getAwardIcon = (iconType, color) => {
    switch (iconType) {
      case 'trophy':
        return <Trophy size={24} style={{ color }} />;
      case 'table-tennis':
        return <TableTennisIcon size={24} color={color} />;
      case 'yoga':
        return <YogaIcon size={24} color={color} />;
      case 'users':
        return <Users size={24} style={{ color }} />;
      case 'code':
        return <Code size={24} style={{ color }} />;
      case 'research':
        return <FileSearch size={24} style={{ color }} />;
      default:
        return <Award size={24} style={{ color }} />;
    }
  };

  const handleViewEvidence = (award, e) => {
    e.stopPropagation();

    if (award.documentPath) {
      setSelectedDoc({
        title: award.title,
        issuer: award.issuer,
        category: award.category,
        description: award.description,
        documentPath: award.documentPath
      });
    } else {
      setNoticeMessage(`Evidence for "${award.title}" is archived in institutional records.`);
      setTimeout(() => setNoticeMessage(null), 3500);
    }
  };

  return (
    <section id="achievements" className="section-wrapper" aria-label="Awards and Achievements">
      <div className="container">
        {/* Section Header */}
        <div className="section-label">ACHIEVEMENTS // 15</div>
        <h2 className="section-title">Awards &amp; Institutional Achievements</h2>
        <p className="section-subtitle">
          Recognitions received across academic excellence, sports, technical competitions, innovation, and other institutional activities.
        </p>

        {noticeMessage && (
          <div className="award-notice-banner" role="alert">
            <AlertCircle size={16} />
            <span>{noticeMessage}</span>
          </div>
        )}

        {/* 3-column responsive card grid */}
        <div className="awards-curved-grid">
          {awardsData.map((award, index) => {
            const isBlue = award.accentType === 'blue';
            const accentColor = isBlue ? '#38BDF8' : '#F59E0B';

            return (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1]
                }}
              >
                <GlowingShadow>
                  <div
                    className={`award-curved-card ${isBlue ? 'accent-electric-blue' : 'accent-warm-gold'}`}
                  >
                    {/* Reference style curved corner radial gradient sweep */}
                    <div className="award-curved-glow" />

                    {/* Top Row: Circular Icon + Number Tag */}
                    <div className="award-card-header">
                      <div className="award-icon-circle">
                        {getAwardIcon(award.iconType, accentColor)}
                      </div>
                      <span className="award-number-tag">{award.number}</span>
                    </div>

                    {/* Content Details */}
                    <div className="award-card-body">
                      <div className="award-category-eyebrow">
                        {award.category}
                      </div>

                      <h3 className="award-item-title">
                        {award.title}
                      </h3>

                      <p className="award-item-desc">
                        {award.description}
                      </p>

                      {/* Outlined Action Button matching reference */}
                      <div className="award-card-action">
                        <button
                          onClick={(e) => handleViewEvidence(award, e)}
                          className="award-view-evidence-btn"
                          aria-label={`View evidence for ${award.title}`}
                        >
                          <span>VIEW EVIDENCE</span>
                          <ExternalLink size={14} className="award-arrow-icon" />
                        </button>
                      </div>
                    </div>
                  </div>
                </GlowingShadow>
              </motion.div>
            );
          })}
        </div>
      </div>

      {selectedDoc && (
        <DocumentViewerModal
          doc={selectedDoc}
          onClose={() => setSelectedDoc(null)}
        />
      )}
    </section>
  );
}
