/* ===================================================================
   ANUPRIYA R | ANIMATED 3D FOLDER CARDS & CERTIFICATION ARCHIVE
   Category 05: 2 Dynamic 3D Folder Cards with Interactive Hover State
   - Default: Dark texture background (Folder 01 / Folder 03 style)
   - On Hover: Revealing vibrant metallic 3D numeral / certificate art (Folder 02 style)
   - High-level 3D perspective tilt & spring physics
   =================================================================== */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowLeft, ExternalLink, ShieldCheck, Sparkles, Layers } from 'lucide-react';
import { certificationFolders } from '../../data/certifications';
import DocumentViewerModal from '../layout/DocumentViewerModal';
import GlowingShadow from '../ui/GlowingShadow';

/* ── 3D Interactive Folder Card Component ── */
function FolderCard3D({ folder, isActive, onClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  // Mouse tilt tracking values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for 3D physics tilt
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), { stiffness: 260, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), { stiffness: 260, damping: 20 });
  const brightness = useTransform(mouseY, [-0.5, 0.5], [1.1, 0.95]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        filter: brightness
      }}
      whileHover={{ y: -14, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 340, damping: 22 }}
      className={`folder-card-wrapper ${isHovered ? 'folder-card-hovered' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`Open folder ${folder.number}: ${folder.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      {/* ── BASE BACKGROUND (Always Present) ── */}
      <div className="folder-base-dark-bg" />

      {/* ── TOP AMBIENT GRADIENT ── */}
      <div
        className="folder-gradient-backdrop"
        style={{ background: folder.bgGradient }}
      />

      {/* ── REVEAL ART LAYER ON HOVER (Matches Folder 02 from Reference Image) ── */}
      {/* When hovered, transforms card to Folder 02 appearance with bright background and 3D metallic numeral */}
      <motion.div
        className="folder-hover-reveal-art"
        initial={false}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.94,
          y: isHovered ? 0 : 20
        }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Vibrant backdrop reflecting reference card 02 */}
        <div
          className="folder-vibrant-glow"
          style={{
            background: folder.id === 'folder-01'
              ? 'radial-gradient(circle at 40% 20%, #e63920 0%, #901625 45%, #15102a 100%)'
              : 'radial-gradient(circle at 60% 20%, #FF9F43 0%, #E65100 40%, #1a0933 100%)'
          }}
        />

        {/* 3D Metallic Numeral Sculpture in Upper Section */}
        <div className="folder-3d-numeral-art" style={{ transform: 'translateZ(45px)' }}>
          <span
            className="folder-3d-huge-num"
            style={{
              backgroundImage: folder.artNumberColor
            }}
          >
            {folder.number.replace('0', '')}
          </span>
          <div className="folder-3d-reflection-sweep" />
        </div>
      </motion.div>

      {/* ── TOP HEADER / TAB: CUTOUT BADGE + ARROW ── */}
      <div className="folder-top-bar" style={{ transform: 'translateZ(35px)' }}>
        {/* Folder Tab Cutout Shape (polygon clip path matching reference) */}
        <motion.div
          className="folder-tab-badge"
          animate={{
            backgroundColor: isHovered ? '#FFFFFF' : 'rgba(18, 23, 34, 0.96)',
            color: isHovered ? '#0A0D14' : '#F8FAFC'
          }}
          transition={{ duration: 0.3 }}
          style={{
            clipPath: 'polygon(0 0, 84% 0, 100% 100%, 0 100%)'
          }}
        >
          <span className="folder-number-text">
            {folder.number}
          </span>
        </motion.div>

        {/* Top-Right Arrow Action Circle */}
        <div className="folder-arrow-action">
          <motion.div
            animate={isHovered ? { scale: 1.18, rotate: 14, backgroundColor: '#FFFFFF' } : { scale: 1, rotate: 0, backgroundColor: 'rgba(14, 18, 27, 0.85)' }}
            transition={{ type: 'spring', stiffness: 420, damping: 20 }}
            className="folder-arrow-circle"
            style={{ borderColor: isHovered ? folder.arrowColor : 'var(--border)' }}
          >
            <ArrowUpRight
              size={20}
              style={{ color: isHovered ? '#0A0D14' : folder.arrowColor }}
              strokeWidth={2.8}
            />
          </motion.div>
        </div>
      </div>

      {/* ── FOLDER CONTENT BODY ── */}
      <motion.div
        className="folder-content-body"
        style={{ transform: 'translateZ(40px)' }}
        animate={{
          backgroundColor: isHovered ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
          color: isHovered ? '#0A0D14' : '#F8FAFC'
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Meta row: category badge + count */}
        <div className="folder-meta-row">
          <span
            className="folder-category-tag"
            style={{
              color: isHovered ? '#0A0D14' : folder.badgeColor,
              borderColor: isHovered ? 'rgba(0,0,0,0.2)' : `${folder.badgeColor}40`,
              background: isHovered ? 'rgba(0,0,0,0.06)' : `${folder.badgeColor}15`
            }}
          >
            {folder.category}
          </span>
          <span
            className="folder-count-tag"
            style={{ color: isHovered ? '#475569' : 'var(--text-muted)' }}
          >
            {folder.certCount} Credentials
          </span>
        </div>

        <h3
          className="folder-card-title"
          style={{ color: isHovered ? '#0A0D14' : 'var(--text-primary)' }}
        >
          {folder.title}
        </h3>

        <p
          className="folder-card-desc"
          style={{ color: isHovered ? '#334155' : 'var(--text-secondary)' }}
        >
          {folder.description}
        </p>

        {/* Folder Footer Action */}
        <div
          className="folder-card-footer"
          style={{ borderTopColor: isHovered ? 'rgba(0,0,0,0.1)' : 'var(--border-subtle)' }}
        >
          <span
            className="folder-click-prompt"
            style={{ color: isHovered ? '#0A0D14' : 'var(--text-primary)' }}
          >
            <Sparkles size={14} style={{ color: folder.arrowColor }} />
            <span>CLICK TO OPEN FOLDER</span>
          </span>
          <span
            className="folder-issuer-tag"
            style={{ color: isHovered ? '#64748B' : 'var(--text-muted)' }}
          >
            {folder.issuer}
          </span>
        </div>
      </motion.div>

      {/* ── AMBIENT 3D BORDER OVERLAY ── */}
      <motion.div
        className="folder-border-overlay"
        animate={{
          borderColor: isHovered ? folder.activeBorder : 'var(--border)',
          boxShadow: isHovered ? `0 24px 50px -10px ${folder.glowColor}` : 'var(--shadow-card)'
        }}
        transition={{ duration: 0.25 }}
      />
    </motion.div>
  );
}

/* ── Main CertificateGallery Component ── */
export default function CertificateGallery() {
  const [activeFolderId, setActiveFolderId] = useState(null);
  const [selectedDoc, setSelectedDoc] = useState(null);

  const activeFolder = certificationFolders.find(f => f.id === activeFolderId);

  return (
    <section id="certifications" className="section-wrapper" aria-label="Certifications Gallery">
      <div className="container">
        {/* Section Header */}
        <div className="section-label">05 // CREDENTIALS &amp; VERIFIED EVIDENCE</div>
        <h2 className="section-title">Certifications &amp; Credentials</h2>
        <p className="section-subtitle">
          Interactive dual-folder credential archive. Hover over any folder to reveal its 3D design (Card 02 style); click to unfold all verified credentials.
        </p>

        <AnimatePresence mode="wait">
          {!activeFolder ? (
            /* =========================================================
               VIEW 1: TWO 3D FOLDER CARDS (Industry vs Online)
               ========================================================= */
            <motion.div
              key="two-folder-grid"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="folders-dual-grid"
            >
              {certificationFolders.map((folder) => (
                <GlowingShadow key={folder.id}>
                  <FolderCard3D
                    folder={folder}
                    onClick={() => setActiveFolderId(folder.id)}
                  />
                </GlowingShadow>
              ))}
            </motion.div>
          ) : (
            /* =========================================================
               VIEW 2: OPENED FOLDER DETAIL & CERTIFICATE COLLECTION
               ========================================================= */
            <motion.div
              key={`folder-collection-${activeFolder.id}`}
              initial={{ opacity: 0, scale: 0.97, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -20 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="folder-opened-container"
            >
              {/* Folder Banner */}
              <div
                className="folder-opened-banner"
                style={{
                  background: activeFolder.bgGradient,
                  borderColor: activeFolder.activeBorder
                }}
              >
                <div className="folder-banner-content">
                  <div className="folder-banner-left">
                    <button
                      onClick={() => setActiveFolderId(null)}
                      className="folder-back-btn"
                      aria-label="Back to folders overview"
                    >
                      <ArrowLeft size={16} />
                      <span>BACK TO ALL FOLDERS</span>
                    </button>

                    <div className="folder-banner-heading">
                      <span className="folder-banner-num">{activeFolder.number}</span>
                      <div>
                        <h3 className="folder-banner-title">{activeFolder.title}</h3>
                        <p className="folder-banner-sub">
                          {activeFolder.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="folder-banner-stats">
                    <div className="folder-stat-badge">
                      <ShieldCheck size={20} style={{ color: activeFolder.arrowColor }} />
                      <div>
                        <div className="folder-stat-num">{activeFolder.certificates.length}</div>
                        <div className="folder-stat-lbl">VERIFIED FILES</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Certificate Cards Grid */}
              <div className="folder-certs-grid">
                {activeFolder.certificates.map((cert, index) => (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.06,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    whileHover={{ y: -5 }}
                  >
                    <GlowingShadow>
                      <div className="cert-detail-card">
                        {/* Header badge & year */}
                        <div className="cert-issuer-row">
                          <span
                            className="cert-badge-pill"
                            style={{
                              background: `${cert.badgeColor}18`,
                              color: cert.badgeColor,
                              borderColor: `${cert.badgeColor}44`
                            }}
                          >
                            {cert.badge}
                          </span>
                          <span className="cert-year-tag">{cert.year}</span>
                        </div>

                        <div className="cert-category-label">{cert.category}</div>
                        <h4 className="cert-card-heading">{cert.title}</h4>
                        <p className="cert-card-summary">{cert.description}</p>

                        {/* Footer View Action */}
                        <div className="cert-footer">
                          <span className="verify-status">
                            <span className="verify-dot" />
                            <span>{cert.issuer}</span>
                          </span>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedDoc(cert);
                            }}
                            className="btn-secondary btn-sm cert-view-action"
                            aria-label={`View certificate evidence for ${cert.title}`}
                          >
                            <ExternalLink size={13} />
                            <span>VIEW EVIDENCE</span>
                          </button>
                        </div>
                      </div>
                    </GlowingShadow>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Return Button */}
              <div className="folder-bottom-return">
                <button
                  onClick={() => setActiveFolderId(null)}
                  className="btn-secondary"
                >
                  <ArrowLeft size={16} />
                  <span>RETURN TO CERTIFICATION FOLDERS</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Global Document Viewer Modal */}
      {selectedDoc && (
        <DocumentViewerModal
          doc={selectedDoc}
          onClose={() => setSelectedDoc(null)}
        />
      )}
    </section>
  );
}
