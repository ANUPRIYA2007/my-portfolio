/* ===================================================================
   ANUPRIYA R | GSAP INTERACTION & SCROLL ANIMATION ENGINE
   Executive Professional Animations powered by GSAP & ScrollTrigger
   =================================================================== */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes all global GSAP scroll-triggered animations and micro-interactions
 */
export function initGsapAnimations() {
  // Clear any existing scroll triggers to prevent duplicate listeners on re-render
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

  // 1. TOP SCROLL PROGRESS INDICATOR
  const progressBar = document.querySelector('.global-scroll-progress');
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2
      }
    });
  }

  // 2. SECTION HEADERS REVEAL (Label, Title, Subtitle)
  const sections = document.querySelectorAll('.section-wrapper');
  sections.forEach((section) => {
    const label = section.querySelector('.section-label');
    const title = section.querySelector('.section-title');
    const subtitle = section.querySelector('.section-subtitle');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });

    if (label) {
      tl.fromTo(
        label,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' }
      );
    }

    if (title) {
      tl.fromTo(
        title,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
        label ? '-=0.3' : 0
      );
    }

    if (subtitle) {
      tl.fromTo(
        subtitle,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      );
    }
  });

  // 3. STUDENT PROFILE CARDS & METRICS
  const profileSection = document.querySelector('#profile');
  if (profileSection) {
    const profileCards = profileSection.querySelectorAll('.metric-card, .profile-narrative-card > div, .surface-card');
    if (profileCards.length > 0) {
      gsap.fromTo(
        profileCards,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: profileSection,
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );
    }

    // Number counter animation for metrics
    const metricValues = profileSection.querySelectorAll('.metric-value');
    metricValues.forEach((el) => {
      const rawText = el.innerText.trim();
      const numMatch = rawText.match(/([0-9.]+)/);
      if (numMatch) {
        const targetNum = parseFloat(numMatch[1]);
        const suffix = rawText.replace(numMatch[1], '');
        const proxy = { val: 0 };

        gsap.to(proxy, {
          val: targetNum,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          onUpdate: () => {
            el.innerText = (targetNum % 1 !== 0 ? proxy.val.toFixed(2) : Math.round(proxy.val)) + suffix;
          }
        });
      }
    });
  }

  // 4. PROFESSIONAL PROFILES GRID (Category 04)
  const profileGrid = document.querySelector('.profiles-grid');
  if (profileGrid) {
    const cards = profileGrid.querySelectorAll('.profile-link-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 28, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.08,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: profileGrid,
          start: 'top 82%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  // 5. CERTIFICATIONS GRID (Category 05)
  const certsGrid = document.querySelector('.certs-grid');
  if (certsGrid) {
    const certCards = certsGrid.querySelectorAll('.cert-card');
    gsap.fromTo(
      certCards,
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: certsGrid,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  // 6. PROJECTS SHOWCASE (Category 06)
  const projectItems = document.querySelectorAll('.project-item-block');
  projectItems.forEach((item, index) => {
    const leftFrame = item.querySelector('.project-preview-frame');
    const rightContent = item.children[1];

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });

    if (leftFrame) {
      tl.fromTo(
        leftFrame,
        { opacity: 0, x: -30, scale: 0.98 },
        { opacity: 1, x: 0, scale: 1, duration: 0.8, ease: 'power3.out' }
      );
    }

    if (rightContent) {
      tl.fromTo(
        rightContent,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      );
    }
  });

  // 7. TIMELINES & EXPERIENCE (Categories 07 & 08)
  const timelineEntries = document.querySelectorAll('.timeline-entry');
  if (timelineEntries.length > 0) {
    gsap.fromTo(
      timelineEntries,
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.timeline-track',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  // 8. TECHNICAL SKILLS MATRIX
  const skillsMatrix = document.querySelector('.skills-matrix-grid');
  if (skillsMatrix) {
    const categories = skillsMatrix.querySelectorAll('.skill-category-block');
    gsap.fromTo(
      categories,
      { opacity: 0, y: 30, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: skillsMatrix,
          start: 'top 82%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  // 9. ROADMAP & MILESTONES
  const roadmapGrid = document.querySelector('.roadmap-grid');
  if (roadmapGrid) {
    const cards = roadmapGrid.querySelectorAll('.roadmap-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: roadmapGrid,
          start: 'top 82%',
          toggleActions: 'play none none none'
        }
      }
    );
  }

  // 10. GENERAL SURFACE CARDS IN EVIDENCE SECTIONS
  const otherSections = document.querySelectorAll('#hackathons, #aptitude, #leadership, #workshops, #research, #achievements, #other-evidence');
  otherSections.forEach((sec) => {
    const cards = sec.querySelectorAll('.surface-card');
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    }
  });

  // 11. AMBIENT MOUSE LIGHT FLUID GLOW ON CARDS
  setupCardMouseGlow();
}

/**
 * Creates subtle interactive spotlight tracking on cards for modern dark-mode depth
 */
function setupCardMouseGlow() {
  const cards = document.querySelectorAll('.surface-card, .cert-card, .profile-link-card, .project-preview-frame, .metric-card, .roadmap-card');
  
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--card-mouse-x', `${x}px`);
      card.style.setProperty('--card-mouse-y', `${y}px`);
    });
  });
}
