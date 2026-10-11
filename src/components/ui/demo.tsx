import React from "react";
import { GridBackground, DarkGridDemo } from "./grid-background";
import { GlowingShadow } from "./glowing-shadow";

/**
 * Reference Demo File
 * Contains the reference examples for both supplied components:
 * 1. Dark grid background demo
 * 2. Glowing shadow card demo
 */
export function GlowingShadowDemo() {
  return (
    <div className="flex min-h-[300px] items-center justify-center p-8">
      <GlowingShadow>
        <div className="p-8 text-center font-bold text-white text-xl">
          Glowing Shadow
        </div>
      </GlowingShadow>
    </div>
  );
}

export function GridBackgroundDemo() {
  return (
    <DarkGridDemo>
      <div className="flex min-h-screen items-center justify-center">
        <h1 className="text-4xl font-bold text-white">Grid Background</h1>
      </div>
    </DarkGridDemo>
  );
}

export default function DemoPage() {
  return (
    <div>
      <GridBackgroundDemo />
      <GlowingShadowDemo />
    </div>
  );
}
