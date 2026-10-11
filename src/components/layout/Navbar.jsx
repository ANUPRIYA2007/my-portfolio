/* ===================================================================
   ANUPRIYA R | COMPACT TOP NAVIGATION BAR
   =================================================================== */

import React, { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { studentProfile } from '../../data/profile';

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className={`site-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="nav-brand" aria-label="Anupriya R. Homepage">
          <span>ANUPRIYA</span>
          <span className="nav-brand-dot">.</span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Main Navigation">
          <ul className={`nav-links-list ${mobileOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="nav-item-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Action Buttons */}
        <div className="nav-actions">
          <button
            onClick={onOpenResume}
            className="btn-secondary btn-sm"
            style={{ padding: '7px 14px', fontSize: '0.78rem' }}
            title="View Official Academic Resume"
          >
            <FileText size={14} />
            <span>VIEW CV</span>
          </button>

          <button
            className="mobile-nav-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
