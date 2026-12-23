import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Skeleton } from './Skeleton';

interface PortraitThreeStageProps {
  theme: 'light' | 'dark';
  src?: string;
  smilingSrc?: string;
  isSmiling?: boolean;
  onReady?: () => void;
}

/**
 * High-sharpness hybrid portrait stage:
 * - Three.js WebGL canvas (z-0) renders true 3D orbital rings, wireframe halo,
 *   atmospheric depth disk, and floating particles with cursor-driven 3D parallax.
 * - Foreground transparent cutout PNGs (z-10) render as native DOM <img> layers
 *   (NOT mipmapped/tilted WebGL textures) so skin, eyes, hair, and suit weave
 *   stay 100% tack-sharp and cross-fade seamlessly into the smiling portrait.
 */
export function PortraitThreeStage({
  theme,
  src = '/assets/portrait-cutout.webp',
  smilingSrc = '/assets/portrait-smiling-cutout.webp',
  isSmiling = false,
  onReady,
}: PortraitThreeStageProps) {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const [imgReady, setImgReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const themeRef = useRef(theme);
  const onReadyRef = useRef(onReady);
  const materialsRef = useRef<{
    ringOuter: THREE.MeshBasicMaterial | null;
    ringInner: THREE.MeshBasicMaterial | null;
    geoWire: THREE.LineBasicMaterial | null;
    particles: THREE.PointsMaterial | null;
    rimGlow: THREE.MeshBasicMaterial | null;
  }>({ ringOuter: null, ringInner: null, geoWire: null, particles: null, rimGlow: null });

  themeRef.current = theme;
  onReadyRef.current = onReady;

  // Live theme & smile state color updates without rebuilding WebGL context
  useEffect(() => {
    const mats = materialsRef.current;
    const isDark = theme === 'dark';
    mats.ringOuter?.color.set(isSmiling ? (isDark ? 0x93b8e8 : 0x2563eb) : (isDark ? 0x7b97b8 : 0x354e6e));
    if (mats.ringOuter) mats.ringOuter.opacity = isSmiling ? (isDark ? 0.52 : 0.36) : (isDark ? 0.36 : 0.24);
    mats.ringInner?.color.set(isDark ? 0xb7bbc4 : 0x222a3c);
    if (mats.ringInner) mats.ringInner.opacity = isSmiling ? (isDark ? 0.38 : 0.24) : (isDark ? 0.26 : 0.16);
    mats.geoWire?.color.set(isSmiling ? (isDark ? 0x93b8e8 : 0x354e6e) : (isDark ? 0x8fa9c7 : 0x7b8288));
    if (mats.geoWire) mats.geoWire.opacity = isSmiling ? (isDark ? 0.26 : 0.2) : (isDark ? 0.18 : 0.14);
    mats.particles?.color.set(isSmiling ? (isDark ? 0xb7d4f5 : 0x354e6e) : (isDark ? 0x9eb8d6 : 0x222a3c));
    if (mats.particles) mats.particles.opacity = isSmiling ? (isDark ? 0.78 : 0.52) : (isDark ? 0.58 : 0.34);
    mats.rimGlow?.color.set(isSmiling ? (isDark ? 0x2e4a6f : 0xcbd8ea) : (isDark ? 0x354e6e : 0xb7bbc4));
    if (mats.rimGlow) mats.rimGlow.opacity = isSmiling ? (isDark ? 0.38 : 0.36) : (isDark ? 0.28 : 0.24);
  }, [theme, isSmiling]);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setWebglFailed(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = Math.max(host.clientWidth, 300);
    const height = Math.max(host.clientHeight, 300);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.04, 6.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const isDark = themeRef.current === 'dark';

    // 1. Soft atmospheric backdrop halo disk behind cutout
    const rimGeo = new THREE.CircleGeometry(1.76, 64);
    const rimGlow = new THREE.MeshBasicMaterial({
      color: isDark ? 0x354e6e : 0xb7bbc4,
      transparent: true,
      opacity: isDark ? 0.28 : 0.24,
      depthWrite: false,
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimGlow);
    rimMesh.position.set(0, 0.08, -0.75);
    rootGroup.add(rimMesh);

    // 2. Two tilted minimalist orbital rings
    const ringOuterGeo = new THREE.TorusGeometry(2.04, 0.012, 12, 120);
    const ringOuter = new THREE.MeshBasicMaterial({
      color: isDark ? 0x7b97b8 : 0x354e6e,
      transparent: true,
      opacity: isDark ? 0.36 : 0.24,
      depthWrite: false,
    });
    const ringOuterMesh = new THREE.Mesh(ringOuterGeo, ringOuter);
    ringOuterMesh.position.set(0, 0.05, -0.62);
    ringOuterMesh.rotation.set(1.18, 0.34, 0.2);
    rootGroup.add(ringOuterMesh);

    const ringInnerGeo = new THREE.TorusGeometry(1.66, 0.009, 10, 96);
    const ringInner = new THREE.MeshBasicMaterial({
      color: isDark ? 0xb7bbc4 : 0x222a3c,
      transparent: true,
      opacity: isDark ? 0.26 : 0.16,
      depthWrite: false,
    });
    const ringInnerMesh = new THREE.Mesh(ringInnerGeo, ringInner);
    ringInnerMesh.position.set(0, 0.08, -0.45);
    ringInnerMesh.rotation.set(-0.92, 0.55, 0.45);
    rootGroup.add(ringInnerMesh);

    // 3. Geometric wireframe polyhedron behind shoulders
    const icoGeo = new THREE.IcosahedronGeometry(1.9, 1);
    const wireEdges = new THREE.EdgesGeometry(icoGeo);
    const geoWire = new THREE.LineBasicMaterial({
      color: isDark ? 0x8fa9c7 : 0x7b8288,
      transparent: true,
      opacity: isDark ? 0.18 : 0.14,
      depthWrite: false,
    });
    const wireMesh = new THREE.LineSegments(wireEdges, geoWire);
    wireMesh.position.set(0, 0.08, -0.95);
    rootGroup.add(wireMesh);

    // 4. Floating depth particle aura
    const particleCount = 72;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + Math.random() * 0.4;
      const radius = 1.48 + Math.random() * 0.88;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.92;
      positions[i * 3 + 2] = -0.3 + (Math.random() - 0.5) * 1.1;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: isDark ? 0x9eb8d6 : 0x222a3c,
      size: 0.046,
      transparent: true,
      opacity: isDark ? 0.58 : 0.34,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const particlePoints = new THREE.Points(particleGeo, particlesMat);
    rootGroup.add(particlePoints);

    materialsRef.current = { ringOuter, ringInner, geoWire, particles: particlesMat, rimGlow };

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      target.x = Math.max(-1, Math.min(1, nx));
      target.y = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!host) return;
      const w = Math.max(host.clientWidth, 300);
      const h = Math.max(host.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(host);

    const startTime = performance.now();
    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = (performance.now() - startTime) * 0.001;

      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;

      // Full 3D parallax & motion on background geometry ONLY
      rootGroup.rotation.y = current.x * 0.14 + Math.sin(elapsed * 0.5) * 0.025;
      rootGroup.rotation.x = current.y * 0.09 + Math.cos(elapsed * 0.45) * 0.015;
      ringOuterMesh.rotation.z = elapsed * 0.14;
      ringOuterMesh.rotation.y = 0.34 + current.x * 0.18;
      ringInnerMesh.rotation.z = -elapsed * 0.18;
      ringInnerMesh.rotation.x = -0.92 + current.y * 0.16;
      wireMesh.rotation.y = elapsed * 0.08 + current.x * 0.12;
      wireMesh.rotation.x = elapsed * 0.05;
      particlePoints.rotation.y = -elapsed * 0.06 + current.x * 0.1;
      particlePoints.rotation.z = elapsed * 0.025;

      // Counter-shift foreground portrait by a crisp integer-friendly pixel parallax (zero blur/rotation!)
      if (portraitWrapRef.current) {
        const pxX = current.x * 6;
        const pxY = current.y * 4 + Math.sin(elapsed * 0.85) * 2.5;
        portraitWrapRef.current.style.transform = `translate3d(${pxX.toFixed(2)}px, ${pxY.toFixed(2)}px, 0)`;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObs.disconnect();

      rimGeo.dispose();
      rimGlow.dispose();
      ringOuterGeo.dispose();
      ringOuter.dispose();
      ringInnerGeo.dispose();
      ringInner.dispose();
      icoGeo.dispose();
      wireEdges.dispose();
      geoWire.dispose();
      particleGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
      materialsRef.current = { ringOuter: null, ringInner: null, geoWire: null, particles: null, rimGlow: null };
    };
  }, []);

  return (
    <div className="relative aspect-[896/902] w-full select-none">
      {/* Independent structural portrait skeleton until crisp native PNG is decoded */}
      {!imgReady && (
        <div className="pointer-events-none absolute inset-0 z-20">
          <Skeleton variant="hero-portrait" label="Loading portrait" />
        </div>
      )}

      {/* Layer 0: Interactive Three.js 3D orbital rings & particle aura */}
      {!webglFailed && (
        <div
          ref={canvasHostRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 z-0"
        />
      )}

      {/* Layer 1: Native razor-sharp cutout portrait (NO WebGL mipmap blur, NO filter blur) */}
      <div
        ref={portraitWrapRef}
        className={`relative z-10 flex h-full w-full items-end justify-center transition-opacity duration-500 ${
          imgReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <img
          src={src}
          alt="Mohamed Aziz Ben Smida portrait"
          width={896}
          height={902}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          onLoad={() => {
            setImgReady(true);
            onReadyRef.current?.();
          }}
          onError={() => {
            setImgReady(true);
            onReadyRef.current?.();
          }}
          className="h-full w-full object-contain object-bottom"
        />
        <img
          src={smilingSrc}
          alt="Mohamed Aziz Ben Smida smiling portrait"
          width={896}
          height={902}
          loading="eager"
          decoding="sync"
          aria-hidden={!isSmiling}
          className={`pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom transition-opacity duration-500 ease-out ${
            isSmiling ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    </div>
  );
}
