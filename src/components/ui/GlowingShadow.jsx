import React, { useEffect } from "react";
import { cn } from "../../lib/utils";

// Injects the CSS rules once globally into document.head
let glowCssInjected = false;

function injectGlowCSS() {
  if (glowCssInjected || typeof document === "undefined") return;
  glowCssInjected = true;

  const style = document.createElement("style");
  style.setAttribute("data-glow-shadow-styles", "");
  style.textContent = `
    @property --angle {
      syntax: "<angle>";
      inherits: false;
      initial-value: 0deg;
    }
    @property --hue {
      syntax: "<number>";
      inherits: true;
      initial-value: 0;
    }

    /* ── Wrapper: creates the visible border gap ── */
    .glow-container {
      --card-radius: 16px;
      --border-width: 2px;
      --animation-speed: 4s;
      --interaction-speed: 0.4s;

      position: relative;
      width: 100%;
      height: 100%;
      border-radius: var(--card-radius);
      padding: var(--border-width);
      box-sizing: border-box;
      z-index: 2;

      /* Animated conic-gradient border — the running line */
      background: conic-gradient(
        from var(--angle),
        transparent 0%,
        transparent 70%,
        hsl(calc(var(--hue) * 1deg) 100% 65%) 80%,
        hsl(calc(calc(var(--hue) + 60) * 1deg) 100% 70%) 90%,
        transparent 100%
      );

      animation: glow-border-spin var(--animation-speed) linear infinite,
                 glow-hue-cycle var(--animation-speed) linear infinite;
    }

    /* Default (non-hover): dim the border line */
    .glow-container:not(:hover) {
      background: conic-gradient(
        from var(--angle),
        transparent 0%,
        transparent 75%,
        rgba(100, 130, 200, 0.35) 85%,
        rgba(120, 150, 220, 0.5) 90%,
        transparent 100%
      );
    }

    /* Inner content — fills the wrapper, leaves only the border gap showing */
    .glow-content {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: calc(var(--card-radius) - var(--border-width));
      overflow: hidden;
      box-sizing: border-box;
      z-index: 1;
    }

    /* On hover: bright coloured running line */
    .glow-container:hover {
      animation: glow-border-spin var(--animation-speed) linear infinite,
                 glow-hue-cycle var(--animation-speed) linear infinite;
      filter: drop-shadow(0 0 6px hsl(calc(var(--hue) * 1deg) 100% 60%));
    }

    /* Border spin — rotates the conic-gradient */
    @keyframes glow-border-spin {
      from { --angle: 0deg;   }
      to   { --angle: 360deg; }
    }

    /* Hue cycle — shifts the colour of the running light */
    @keyframes glow-hue-cycle {
      0%   { --hue: 200; }
      33%  { --hue: 280; }
      66%  { --hue: 160; }
      100% { --hue: 200; }
    }
  `;
  document.head.appendChild(style);
}

export function GlowingShadow({
  children,
  className = "",
  style = {}
}) {
  useEffect(() => {
    injectGlowCSS();
  }, []);

  return (
    <div
      className={cn("glow-container", className)}
      style={style}
    >
      <div className="glow-content">
        {children}
      </div>
    </div>
  );
}

export default GlowingShadow;
