/* ===================================================================
   ANUPRIYA R | 3D CHARACTER MODEL & STUDIO FALLBACK
   Loads /models/portfolio-person.glb with Graceful Architectural Fallback
   =================================================================== */

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export class CharacterModel {
  constructor(onLoadCallback, onProgressCallback) {
    this.group = new THREE.Group();
    this.group.name = "CharacterRootGroup";
    this.modelLoaded = false;
    this.isFallback = false;
    this.onLoadCallback = onLoadCallback;
    this.onProgressCallback = onProgressCallback;

    this.init();
  }

  init() {
    const loader = new GLTFLoader();
    const modelPath = '/models/portfolio-person.glb';

    loader.load(
      modelPath,
      (gltf) => {
        // Successful GLB model load
        const model = gltf.scene;
        model.name = "LoadedCharacterGLB";

        // Center and normalize bounding box
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        // Target height ~2.8 units in scene
        const targetHeight = 2.8;
        const scaleFactor = targetHeight / (size.y || 1);
        model.scale.setScalar(scaleFactor);

        // Position grounded at y = -1.4 so center of mass is at y = 0
        model.position.x = -center.x * scaleFactor;
        model.position.y = -box.min.y * scaleFactor - 1.4;
        model.position.z = -center.z * scaleFactor;

        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            if (child.material) {
              child.material.roughness = Math.min(child.material.roughness || 0.6, 0.8);
            }
          }
        });

        this.group.add(model);
        this.modelLoaded = true;
        this.isFallback = false;

        if (this.onLoadCallback) this.onLoadCallback(false);
      },
      (xhr) => {
        if (xhr.lengthComputable && this.onProgressCallback) {
          const percent = Math.round((xhr.loaded / xhr.total) * 100);
          this.onProgressCallback(percent);
        }
      },
      (err) => {
        // Graceful Architectural 3D Fallback:
        // Build an elegant, stylized 3D female avatar with studio materials
        this.createGracefulStudioAvatar();
        this.modelLoaded = true;
        this.isFallback = true;
        if (this.onLoadCallback) this.onLoadCallback(true);
      }
    );
  }

  createGracefulStudioAvatar() {
    const avatarGroup = new THREE.Group();
    avatarGroup.name = "StylizedStudioAvatar";

    // Palette: Charcoal, warm-stone, and satin studio finish
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x1E1C22,
      roughness: 0.35,
      metalness: 0.15
    });

    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xC8BFB0,
      roughness: 0.5,
      metalness: 0.05
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: 0xE5DFD5,
      roughness: 0.4,
      metalness: 0.2
    });

    // 1. Head
    const headGeo = new THREE.SphereGeometry(0.24, 32, 32);
    headGeo.scale(0.85, 1.15, 0.95);
    const head = new THREE.Mesh(headGeo, skinMat);
    head.position.y = 1.05;
    head.castShadow = true;
    avatarGroup.add(head);

    // 2. Sleek Hair Silhouette
    const hairGeo = new THREE.SphereGeometry(0.26, 32, 32);
    hairGeo.scale(0.9, 1.1, 1.1);
    const hair = new THREE.Mesh(hairGeo, bodyMat);
    hair.position.set(0, 1.12, -0.05);
    avatarGroup.add(hair);

    // 3. Neck
    const neckGeo = new THREE.CylinderGeometry(0.09, 0.11, 0.2, 16);
    const neck = new THREE.Mesh(neckGeo, skinMat);
    neck.position.y = 0.8;
    avatarGroup.add(neck);

    // 4. Blazer / Upper Torso
    const torsoGeo = new THREE.CylinderGeometry(0.26, 0.22, 0.65, 24);
    torsoGeo.scale(1.2, 1, 0.75);
    const torso = new THREE.Mesh(torsoGeo, bodyMat);
    torso.position.y = 0.42;
    torso.castShadow = true;
    avatarGroup.add(torso);

    // Collar lapel accent
    const lapelGeo = new THREE.ConeGeometry(0.18, 0.35, 3);
    lapelGeo.rotateX(Math.PI);
    const lapel = new THREE.Mesh(lapelGeo, accentMat);
    lapel.position.set(0, 0.58, 0.12);
    avatarGroup.add(lapel);

    // 5. Belt / Waist
    const waistGeo = new THREE.CylinderGeometry(0.21, 0.22, 0.1, 24);
    const waist = new THREE.Mesh(waistGeo, accentMat);
    waist.position.y = 0.06;
    avatarGroup.add(waist);

    // 6. Tailored Trousers / Lower Torso
    const pelvisGeo = new THREE.CylinderGeometry(0.23, 0.25, 0.3, 24);
    pelvisGeo.scale(1.1, 1, 0.8);
    const pelvis = new THREE.Mesh(pelvisGeo, bodyMat);
    pelvis.position.y = -0.14;
    avatarGroup.add(pelvis);

    // Left Leg
    const legGeo = new THREE.CylinderGeometry(0.11, 0.08, 1.1, 16);
    const leftLeg = new THREE.Mesh(legGeo, bodyMat);
    leftLeg.position.set(-0.14, -0.78, 0);
    leftLeg.castShadow = true;
    avatarGroup.add(leftLeg);

    // Right Leg
    const rightLeg = new THREE.Mesh(legGeo, bodyMat);
    rightLeg.position.set(0.14, -0.78, 0);
    rightLeg.castShadow = true;
    avatarGroup.add(rightLeg);

    // Shoes
    const shoeGeo = new THREE.BoxGeometry(0.12, 0.08, 0.24);
    const leftShoe = new THREE.Mesh(shoeGeo, accentMat);
    leftShoe.position.set(-0.14, -1.35, 0.04);
    avatarGroup.add(leftShoe);

    const rightShoe = new THREE.Mesh(shoeGeo, accentMat);
    rightShoe.position.set(0.14, -1.35, 0.04);
    avatarGroup.add(rightShoe);

    // Arms
    const armGeo = new THREE.CylinderGeometry(0.075, 0.065, 0.85, 16);

    const leftArm = new THREE.Mesh(armGeo, bodyMat);
    leftArm.position.set(-0.38, 0.35, 0);
    leftArm.rotation.z = Math.PI / 18;
    avatarGroup.add(leftArm);

    const rightArm = new THREE.Mesh(armGeo, bodyMat);
    rightArm.position.set(0.38, 0.35, 0);
    rightArm.rotation.z = -Math.PI / 18;
    avatarGroup.add(rightArm);

    // Pedestal studio base
    const baseGeo = new THREE.CylinderGeometry(0.7, 0.75, 0.06, 32);
    const base = new THREE.Mesh(baseGeo, new THREE.MeshStandardMaterial({
      color: 0x121015,
      roughness: 0.7,
      metalness: 0.1
    }));
    base.position.y = -1.41;
    base.receiveShadow = true;
    avatarGroup.add(base);

    this.group.add(avatarGroup);
  }

  // Set rotation directly from scrub (0 to 2*PI radians = 360 degrees)
  setRotationY(angleRadians) {
    this.group.rotation.y = angleRadians;
  }

  dispose() {
    this.group.traverse((child) => {
      if (child.isMesh) {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose());
          } else {
            child.material.dispose();
          }
        }
      }
    });
  }
}
