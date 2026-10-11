/* ===================================================================
   ANUPRIYA R | THREE.JS SCENE COMPONENT
   Interactive 3D Viewport with Scroll Rotation Control
   =================================================================== */

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { setupStudioLighting } from './lighting';
import { CharacterModel } from './CharacterModel';

export default function Scene({ rotationY = 0, onModelLoaded, onProgress }) {
  const mountRef = useRef(null);
  const characterRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const [webGLSupported, setWebGLSupported] = useState(true);

  // Check WebGL availability
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebGLSupported(false);
    } catch (e) {
      setWebGLSupported(false);
    }
  }, []);

  // Update rotation when parent scrub changes
  useEffect(() => {
    if (characterRef.current) {
      characterRef.current.setRotationY(rotationY);
    }
  }, [rotationY]);

  useEffect(() => {
    if (!webGLSupported || !mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth || window.innerWidth * 0.55;
    const height = container.clientHeight || window.innerHeight;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera: carefully positioned to capture full-body avatar
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0.1, 4.4);
    camera.lookAt(0, -0.05, 0);
    cameraRef.current = camera;

    // 3. Renderer with studio settings
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Lighting
    setupStudioLighting(scene);

    // 5. Character
    const character = new CharacterModel(
      (isFallback) => {
        if (onModelLoaded) onModelLoaded(isFallback);
      },
      (percent) => {
        if (onProgress) onProgress(percent);
      }
    );
    characterRef.current = character;
    scene.add(character.group);

    // Apply initial rotation
    character.setRotationY(rotationY);

    // 6. Render Loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    // 7. Responsive Resize
    const handleResize = () => {
      if (!container || !camera || !renderer) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;

      camera.aspect = newWidth / newHeight;

      // Adjust camera distance for mobile/tablet to avoid clipping
      if (window.innerWidth < 768) {
        camera.position.z = 5.2;
        camera.position.y = 0.2;
      } else if (window.innerWidth < 1024) {
        camera.position.z = 4.8;
      } else {
        camera.position.z = 4.4;
      }

      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (character) character.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [webGLSupported]);

  if (!webGLSupported) {
    return (
      <div className="hero-model-fallback">
        <span>3D HARDWARE ACCELERATION UNAVAILABLE</span>
        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          Rendering 2D Architectural View
        </span>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="hero-canvas-container"
      aria-label="Interactive 3D Character Viewport"
      role="region"
    />
  );
}
