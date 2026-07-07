"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * CinematicLayer
 * A transparent, full-viewport Three.js canvas that renders a slow-drifting
 * field of warm orange / white bokeh particles with additive blending and a
 * gentle mouse-parallax camera. Purely decorative and pointer-events: none,
 * so it never interferes with the DOM layers stacked above or below it.
 */
export default function CinematicLayer({ particleCount = 90 }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let width = mount.clientWidth;
    let height = mount.clientHeight;

    // --- Renderer -----------------------------------------------------
    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // --- Scene / Camera -------------------------------------------------
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 18;

    // --- Soft circular sprite (generated once on a canvas) --------------
    const spriteCanvas = document.createElement("canvas");
    spriteCanvas.width = 128;
    spriteCanvas.height = 128;
    const ctx = spriteCanvas.getContext("2d");
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.25, "rgba(255,255,255,0.6)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    const spriteTexture = new THREE.CanvasTexture(spriteCanvas);

    // --- Particle geometry ----------------------------------------------
    const count = particleCount;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count * 3); // per-axis sine phase offsets
    const speeds = new Float32Array(count);

    const warmWhite = new THREE.Color("#fff4e6");
    const ember = new THREE.Color("#ff8a3d");
    const emberSoft = new THREE.Color("#ffcf9e");

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 26;
      positions[i3 + 1] = (Math.random() - 0.5) * 16;
      positions[i3 + 2] = (Math.random() - 0.5) * 14;

      const mixT = Math.random();
      const tint =
        mixT < 0.55
          ? warmWhite
          : mixT < 0.85
          ? emberSoft
          : ember;
      colors[i3] = tint.r;
      colors[i3 + 1] = tint.g;
      colors[i3 + 2] = tint.b;

      sizes[i] = Math.random() * 1.6 + 0.4;

      phases[i3] = Math.random() * Math.PI * 2;
      phases[i3 + 1] = Math.random() * Math.PI * 2;
      phases[i3 + 2] = Math.random() * Math.PI * 2;

      speeds[i] = Math.random() * 0.4 + 0.15;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    // Base position kept separately so we can animate around an anchor
    // rather than accumulating drift/error over time.
    const basePositions = positions.slice();

    const material = new THREE.PointsMaterial({
      size: 0.9,
      map: spriteTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // --- Mouse parallax state --------------------------------------------
    const pointer = { x: 0, y: 0 };
    const targetCamera = { x: 0, y: 0 };

    const handlePointerMove = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // --- Resize handling --------------------------------------------------
    const handleResize = () => {
      width = mount.clientWidth;
      height = mount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    // --- Animation loop -----------------------------------------------------
    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const posAttr = geometry.attributes.position;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const s = speeds[i];
        posAttr.array[i3] =
          basePositions[i3] + Math.sin(elapsed * s + phases[i3]) * 0.9;
        posAttr.array[i3 + 1] =
          basePositions[i3 + 1] +
          Math.sin(elapsed * s * 0.8 + phases[i3 + 1]) * 0.6;
        posAttr.array[i3 + 2] =
          basePositions[i3 + 2] +
          Math.cos(elapsed * s * 0.6 + phases[i3 + 2]) * 0.7;
      }
      posAttr.needsUpdate = true;

      // Gentle parallax: lerp camera toward pointer target, never snapping.
      targetCamera.x += (pointer.x * 1.4 - targetCamera.x) * 0.02;
      targetCamera.y += (-pointer.y * 0.9 - targetCamera.y) * 0.02;
      camera.position.x = targetCamera.x;
      camera.position.y = targetCamera.y;
      camera.lookAt(0, 0, 0);

      points.rotation.y = elapsed * 0.015;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    // --- Cleanup ------------------------------------------------------------
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      spriteTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [particleCount]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 2,
        filter: "blur(0.6px)",
      }}
    />
  );
}
