/* ===================================================================
   ANUPRIYA R | THREE.JS STUDIO LIGHTING SETUP
   Restrained Neutral Studio Illumination (Strictly No Bright Neon)
   =================================================================== */

import * as THREE from 'three';

export function setupStudioLighting(scene) {
  // Soft warm-neutral ambient light
  const ambientLight = new THREE.AmbientLight(0xEAE6DF, 1.4);
  scene.add(ambientLight);

  // Key Studio Directional Light (Soft warm white)
  const keyLight = new THREE.DirectionalLight(0xFFFAF2, 2.2);
  keyLight.position.set(3, 4, 4);
  keyLight.castShadow = true;
  if (keyLight.shadow) {
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 15;
    keyLight.shadow.bias = -0.0005;
  }
  scene.add(keyLight);

  // Fill Light (Neutral cool fill to soften shadows without colored tint)
  const fillLight = new THREE.DirectionalLight(0xD8D4CE, 1.2);
  fillLight.position.set(-3, 2, 3);
  scene.add(fillLight);

  // Subtle Rim / Back Light for silhouette definition against dark background
  const rimLight = new THREE.DirectionalLight(0xF0ECE4, 1.6);
  rimLight.position.set(0, 4, -4);
  scene.add(rimLight);

  // Ground plane bounce light
  const hemiLight = new THREE.HemisphereLight(0xF5F0E6, 0x121015, 0.6);
  scene.add(hemiLight);

  return { ambientLight, keyLight, fillLight, rimLight, hemiLight };
}
