import React, { ReactNode } from "react";
import { cn } from "../../lib/utils";

export interface GridBackgroundProps {
  children?: ReactNode;
  className?: string;
  variant?: "light" | "dark";
}

/**
 * GridBackground Component (TypeScript version)
 *
 * Visual properties preserved:
 * - Full viewport height (min-h-screen / 100vh) and full width (100vw)
 * - Absolutely positioned background layer using inset-0 and z-0
 * - Horizontal grid lines (40px × 40px)
 * - Vertical grid lines (40px × 40px)
 * - Radial glow centered at 50% 60%:
 *     - Magenta glow: rgba(236, 72, 153, 0.22)
 *     - Purple glow: rgba(168, 85, 247, 0.14)
 *     - Radial gradient fades to transparent at 70%
 * - Multiple background layers and original sizing preserved
 * - Pointer events disabled so underlying links/buttons are completely interactive
 */
export function GridBackground({
  children,
  className = "",
  variant = "dark"
}: GridBackgroundProps) {
  const isLight = variant === "light";

  return (
    <div
      className={cn(
        "grid-bg-container fixed inset-0 w-full h-full overflow-hidden pointer-events-none select-none",
        isLight ? "bg-white" : "bg-[#0A0D14]",
        className
      )}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
        backgroundColor: isLight ? "#ffffff" : "#0A0D14"
      }}
      aria-hidden="true"
    >
      {/* Primary Grid Layer: 40px × 40px horizontal and vertical lines */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          backgroundImage: isLight
            ? `
              linear-gradient(to right, rgba(71, 85, 105, 0.18) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(71, 85, 105, 0.18) 1px, transparent 1px)
            `
            : `
              linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)
            `,
          backgroundSize: "40px 40px, 40px 40px"
        }}
      />

      {/* Radial Glow Layer: centered at 50% 60%, magenta & purple fading at 70% */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          backgroundImage: `
            radial-gradient(ellipse 65% 55% at 50% 60%, rgba(236, 72, 153, 0.22) 0%, rgba(168, 85, 247, 0.14) 35%, transparent 70%)
          `,
          backgroundSize: "100% 100%"
        }}
      />

      {children && (
        <div className="relative z-10 pointer-events-auto w-full h-full">
          {children}
        </div>
      )}
    </div>
  );
}

/**
 * Reference Light Grid Demo
 * Full-page white background with subtle grid and magenta/purple radial glow
 */
export function LightGridDemo({ children }: { children?: ReactNode }) {
  return (
    <GridBackground variant="light">
      {children}
    </GridBackground>
  );
}

/**
 * Reference Dark Grid Demo
 * Uses #0f172a and rgba(148,163,184,0.2)
 */
export function DarkGridDemo({ children }: { children?: ReactNode }) {
  return (
    <GridBackground variant="dark">
      {children}
    </GridBackground>
  );
}

export default GridBackground;
