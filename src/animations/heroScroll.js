/* ===================================================================
   ANUPRIYA R | HERO SCROLL ANIMATION CONTROLLER
   GSAP ScrollTrigger Pinned Timeline & 360-Degree Scrub Synchronization
   =================================================================== */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function setupHeroScrollAnimation(triggerElement, onUpdateCallback) {
  if (!triggerElement) return null;

  // Single timeline proxy controlling 360 degrees rotation & stage index
  const proxy = {
    rotation: 0,
    progress: 0
  };

  const st = ScrollTrigger.create({
    trigger: triggerElement,
    start: 'top top',
    end: '+=2800',
    pin: true,
    scrub: 0.6,
    anticipatePin: 1,
    onUpdate: (self) => {
      const progress = self.progress; // 0.0 to 1.0
      const rotationAngle = progress * Math.PI * 2; // 0 to 360 degrees in radians

      // Determine active stage among 5 stages
      // Stage 1: 0.00 - 0.20
      // Stage 2: 0.20 - 0.40
      // Stage 3: 0.40 - 0.60
      // Stage 4: 0.60 - 0.80
      // Stage 5: 0.80 - 1.00
      let stageIndex = 0;
      if (progress < 0.2) stageIndex = 0;
      else if (progress < 0.4) stageIndex = 1;
      else if (progress < 0.6) stageIndex = 2;
      else if (progress < 0.8) stageIndex = 3;
      else stageIndex = 4;

      if (onUpdateCallback) {
        onUpdateCallback({
          progress,
          rotationAngle,
          stageIndex
        });
      }
    }
  });

  return st;
}
